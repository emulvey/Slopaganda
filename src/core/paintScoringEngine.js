import { analyzePainting } from './paintingAnalyzer.js';
import { defaultArtRegistry } from '../art/registry.js';

/**
 * Generous non-timeout latency evaluator.
 * Taking longer NEVER fails or aborts your painting — it smoothly scales your
 * speed bonus / slight latency discount and suspicion impact.
 */
export function evaluateLatency(elapsedSeconds, parSeconds = 90) {
  const t = Math.max(1, elapsedSeconds);
  const ratio = t / parSeconds;

  if (ratio <= 1.0) {
    return {
      speedScore: 100,
      tier: 'Blazing GPU Speed!',
      payoutMultiplier: 1.25,
      suspicionDelta: -5,
    };
  }
  if (ratio <= 1.65) {
    const progress = (ratio - 1.0) / 0.65;
    return {
      speedScore: Math.round(99 - progress * 29),
      tier: 'Fast Neural Inference',
      payoutMultiplier: Number((1.22 - progress * 0.14).toFixed(2)),
      suspicionDelta: -2,
    };
  }
  if (ratio <= 2.4) {
    const progress = (ratio - 1.65) / 0.75;
    return {
      speedScore: Math.round(69 - progress * 34),
      tier: 'Steady Render Pace',
      payoutMultiplier: Number((1.05 - progress * 0.08).toFixed(2)),
      suspicionDelta: 1,
    };
  }
  if (ratio <= 3.4) {
    const progress = (ratio - 2.4) / 1.0;
    return {
      speedScore: Math.round(34 - progress * 24),
      tier: 'Throttled Cluster',
      payoutMultiplier: Number((0.95 - progress * 0.1).toFixed(2)),
      suspicionDelta: 4,
    };
  }
  return {
    speedScore: 5,
    tier: 'Artisanal Human Pace',
    payoutMultiplier: 0.82,
    suspicionDelta: 7,
  };
}

/**
 * Evaluates a freeform painting using perceptually gated pixel analysis,
 * spatial area coverage, composition structure, generous latency scoring,
 * Passpartout-style critic reviews, and Regime Optics.
 */
export function evaluatePaintingDelivery({
  request,
  imageData,
  strokeStats = { strokeCount: 0, brushesUsed: 1 },
  elapsedSeconds,
  world,
  registry = defaultArtRegistry,
}) {
  const req = request.requirements;
  const analysis = analyzePainting(imageData, { world, registry });
  const latency = evaluateLatency(elapsedSeconds, request.parSeconds || 90);
  const breakdown = [];
  const criticQuotes = [];
  const opticalNotes = [];

  // Guard: practically blank canvas
  if (analysis.coverage < 0.025 || strokeStats.strokeCount < 1) {
    return {
      accuracy: 0,
      grade: 'F',
      speedScore: latency.speedScore,
      speedTier: latency.tier,
      payout: 0,
      favorDelta: request.alignment === 'pro_regime' ? -15 : 0,
      suspicionDelta: 18,
      patrioticSabotage: false,
      breakdown: [
        { label: 'Canvas Coverage', status: 'miss', note: 'You delivered an almost blank canvas!' },
      ],
      criticQuotes: ['"Is this conceptual minimalism or did your AI literally crash?"'],
      opticalNotes: [
        request.alignment === 'pro_regime'
          ? 'The Ministry of Optics is furious about receiving an empty white rectangle! (-15 Favor)'
          : 'Clients are deeply suspicious of blank renders. (+18% Suspicion)',
      ],
      analysisSummary: {
        coveragePct: Math.round(analysis.coverage * 100),
        distinctColors: analysis.distinctColors,
        strokes: strokeStats.strokeCount,
      },
    };
  }

  // 1. Subject Likeness (38 pts across requested subjects)
  let likenessPts = 0;
  const perSubWeight = 38 / Math.max(1, req.subjects.length);
  const briefColors = [
    ...req.scene.targetColors,
    ...req.detail.targetColors,
  ];

  for (const sub of req.subjects) {
    const char = world.castById.get(sub.characterId);
    briefColors.push(
      sub.signatureColors.skin,
      sub.signatureColors.hair,
      sub.signatureColors.suit,
      sub.signatureColors.accent,
    );

    const match = analysis.scoreCharacterLikeness(char, sub.zone || 'center');
    const zoneCov = sub.zone === 'left'
      ? analysis.leftCoverage
      : sub.zone === 'right'
        ? analysis.rightCoverage
        : analysis.centerCoverage;

    // Require genuine filled subject presence, not a hollow thin outline
    const zoneMassFactor = Math.min(1, zoneCov / 0.20);
    const subPts = perSubWeight * match.score * (0.20 + 0.80 * zoneMassFactor);
    likenessPts += subPts;

    const matchedLabels = Object.entries(match.matchedParts)
      .filter(([, ok]) => ok)
      .map(([k]) => k);

    if (subPts >= perSubWeight * 0.72) {
      breakdown.push({
        label: `Likeness: ${sub.characterName}`,
        status: 'hit',
        note: `Strong likeness (${matchedLabels.join(', ')}) right in the portrait zone!`,
      });
    } else if (subPts >= perSubWeight * 0.36) {
      breakdown.push({
        label: `Likeness: ${sub.characterName}`,
        status: 'partial',
        note: matchedLabels.length
          ? `Spotted ${matchedLabels.join(' & ')}, but needs fuller coverage of their signature colors.`
          : 'Some figure paint in frame, but palette misses their Ledger portrait.',
      });
    } else {
      breakdown.push({
        label: `Likeness: ${sub.characterName}`,
        status: 'miss',
        note: `No recognizable likeness of ${sub.characterName} — click their Skin/Hair/Outfit dots in the People's Ledger!`,
      });
    }
  }

  // 2. Scene / Backdrop Atmosphere (24 pts)
  // Measured against TOTAL outer canvas area (blank white background scores 0!)
  const sceneMatch = analysis.regionColorMatch(req.scene.targetColors, req.scene.region || 'outer', { strict: false });
  const sceneAreaScore = Math.min(1, sceneMatch.areaRatio / 0.34);
  const scenePts = 24 * sceneAreaScore;
  const blankOuterPct = Math.round((1 - analysis.outerCoverage) * 100);

  if (scenePts >= 17) {
    breakdown.push({
      label: `Setting: ${req.scene.label}`,
      status: 'hit',
      note: `Rich ${req.scene.colorHint} backdrop covering ${Math.round(sceneMatch.areaRatio * 100)}% of the background!`,
    });
  } else if (scenePts >= 8) {
    breakdown.push({
      label: `Setting: ${req.scene.label}`,
      status: 'partial',
      note: `Partial ${req.scene.colorHint} background (${Math.round(sceneMatch.areaRatio * 100)}% of outer frame).`,
    });
  } else {
    breakdown.push({
      label: `Setting: ${req.scene.label}`,
      status: 'miss',
      note: blankOuterPct >= 75
        ? `Background is ${blankOuterPct}% blank paper — paint or bucket-fill ${req.scene.colorHint}!`
        : `Background colors don't match ${req.scene.colorHint}.`,
    });
  }

  // 3. Signature Prop / Accent Detail (18 pts)
  // Strict perceptual matching + interior pixel consensus prevents AA fringes from matching silver/brown!
  const detailMatch = analysis.regionColorMatch(req.detail.targetColors, 'all', { strict: true });
  // Require real painted cluster (~1.6% of total canvas area)
  let detailScore = Math.min(1, detailMatch.areaRatio / 0.018);

  // Multi-color details like Rainbow Clown Wig or Press Mics shouldn't pass off one single color alone
  if (req.detail.id === 'detail_clown_makeup' || req.detail.id === 'detail_press_mics') {
    if (detailMatch.distinctMatched < 2) {
      detailScore *= 0.45;
    }
  }

  const detailPts = 18 * detailScore;
  if (detailPts >= 13) {
    breakdown.push({
      label: `Detail: ${req.detail.label}`,
      status: 'hit',
      note: `Clear ${req.detail.colorHint} feature stands out on the canvas!`,
    });
  } else if (detailPts >= 6) {
    breakdown.push({
      label: `Detail: ${req.detail.label}`,
      status: 'partial',
      note: `Small trace of ${req.detail.colorHint} — make ${req.detail.label} bolder!`,
    });
  } else {
    breakdown.push({
      label: `Detail: ${req.detail.label}`,
      status: 'miss',
      note: `Missing ${req.detail.label} (${req.detail.colorHint}).`,
    });
  }

  // 4. Artistic Craft, Composition & Brief Relevance (20 pts)
  const covScore = Math.min(1, analysis.solidCoverage / 0.42);
  const strokeScore = Math.min(1, (strokeStats.strokeCount || 0) / 10);
  const detailEdgeScore = Math.min(1, analysis.edgeDensity / 0.14);
  const varietyScore = Math.min(1, analysis.distinctColors / 5);
  // Foreground + background both painted (stops hollow doodles AND single solid bucket fills!)
  const compositionScore =
    Math.min(1, analysis.centerCoverage / 0.25) * 0.5 +
    Math.min(1, analysis.outerCoverage / 0.30) * 0.5;
  const paletteRelevance = analysis.computePaletteRelevance(briefColors);

  const rawCraft = 20 * (
    0.25 * covScore +
    0.20 * compositionScore +
    0.20 * detailEdgeScore +
    0.15 * strokeScore +
    0.10 * varietyScore +
    0.10 * paletteRelevance
  );

  // If canvas is mostly bare outline doodle (<12% solid fill), cap craft low;
  // also dampen craft if the painting is completely off-brief!
  const relevanceCraftScale = 0.35 + 0.65 * Math.min(1, paletteRelevance / 0.45);
  const scaledCraft = rawCraft * relevanceCraftScale;
  const craftPts = analysis.solidCoverage < 0.12 ? Math.min(5, scaledCraft) : scaledCraft;

  if (craftPts >= 15) {
    breakdown.push({
      label: 'Artistic Craft & Composition',
      status: 'hit',
      note: `Full painted canvas (${Math.round(analysis.solidCoverage * 100)}% filled, ${strokeStats.strokeCount} strokes, ${analysis.distinctColors} tones).`,
    });
  } else if (craftPts >= 9) {
    breakdown.push({
      label: 'Artistic Craft & Composition',
      status: 'partial',
      note: `Decent sketch (${Math.round(analysis.solidCoverage * 100)}% filled). Filling both figure & background boosts pay!`,
    });
  } else {
    breakdown.push({
      label: 'Artistic Craft & Composition',
      status: 'miss',
      note: analysis.solidCoverage < 0.12
        ? `Bare outline doodle (${Math.round(analysis.solidCoverage * 100)}% filled) — fill in shapes and background!`
        : 'Needs more detail, color contrast, and on-brief paint!',
    });
  }

  // Global brief-relevance sanity damper:
  // If you painted an unrelated solid doodle (e.g. bright yellow duck when the brief wants brown/navy/silver)
  // AND missed both likeness & backdrop, keep total accuracy honest.
  let rawAccuracy = likenessPts + scenePts + detailPts + craftPts;
  if (paletteRelevance < 0.22 && likenessPts < 10 && scenePts < 8) {
    rawAccuracy *= 0.65;
  }

  const accuracy = Math.min(100, Math.round(rawAccuracy));
  const grade = accuracy >= 85 ? 'S' : accuracy >= 70 ? 'A' : accuracy >= 54 ? 'B' : accuracy >= 36 ? 'C' : 'F';

  // Payout: rewards real effort & likeness, multiplied by generous non-timeout speed bonus
  let payout = 0;
  if (accuracy >= 70) {
    payout = Math.round(request.basePayout * (0.85 + accuracy / 350) * latency.payoutMultiplier);
  } else if (accuracy >= 42) {
    payout = Math.round(request.basePayout * (accuracy / 100) * latency.payoutMultiplier);
  } else if (accuracy >= 24) {
    payout = Math.round(request.basePayout * (accuracy / 160));
  }

  // Regime Optics & Patriotic Hallucination Detection!
  const leader = world.cast.find((c) => c.role === 'supreme_leader');
  const leaderLikeness = leader ? analysis.scoreCharacterLikeness(leader, 'center').score : 0;
  const looksHeroicGold = analysis.warmRatio >= 0.26 && analysis.meanLuminance >= 0.42 && analysis.outerCoverage >= 0.25;
  const looksGloomySmear = analysis.murkyRatio >= 0.28 || (analysis.meanLuminance < 0.35 && analysis.solidCoverage > 0.2);

  let favorDelta = 0;
  let patrioticSabotage = false;

  if (request.alignment === 'opposition') {
    if (request.archetype === 'opposition_trap_leader' && leaderLikeness >= 0.5 && looksHeroicGold && !looksGloomySmear) {
      patrioticSabotage = true;
      payout = 0;
      favorDelta += 14;
      opticalNotes.push('PATRIOTIC HALLUCINATION! You painted a radiant golden tribute to the Supreme Leader on an opposition hit-piece! (+14 Favor, $0 burner payout)');
    } else if (accuracy >= 45) {
      favorDelta -= request.archetype === 'opposition_trap_leader' ? 22 : 16;
      opticalNotes.push(`Ministry censors traced this anti-regime painting back to SlopCorp! (${favorDelta} Favor)`);
    } else {
      favorDelta -= 5;
      opticalNotes.push('The opposition client rejected the off-brief doodle, though the Ministry still noticed suspicious traffic. (-5 Favor)');
    }
  } else if (request.alignment === 'pro_regime') {
    if (accuracy >= 68) {
      favorDelta += 9;
      opticalNotes.push('The Ministry of Optics framed your painting in the Palace hallway! (+9 Favor)');
    } else if (accuracy >= 45) {
      favorDelta += 4;
      opticalNotes.push('Acceptable regime propaganda — broadcast on evening news. (+4 Favor)');
    } else if (request.archetype === 'leader_glory' && looksGloomySmear) {
      favorDelta -= 18;
      opticalNotes.push('INSULTING PALETTE! Painting the Supreme Leader in muddy smear tones infuriated the Palace! (-18 Favor)');
    } else {
      favorDelta -= 9;
      opticalNotes.push('The Ministry complained your render looked off-brief and unusable. (-9 Favor)');
    }
  } else {
    if (accuracy >= 65) {
      favorDelta += 2;
      opticalNotes.push('State advertisers loved the crisp broadcast artwork! (+2 Favor)');
    }
  }

  // Human Suspicion
  let suspicionDelta = latency.suspicionDelta;
  if (accuracy >= 70 && craftPts >= 13) {
    suspicionDelta -= 4;
  } else if (craftPts < 7 || analysis.solidCoverage < 0.12) {
    suspicionDelta += 8;
    opticalNotes.push('Commenters wrote: "Why does this AI art look like a hasty MS Paint doodle on white paper?" (+8% Suspicion)');
  }

  // Passpartout-style playful critic reviews!
  if (grade === 'S') {
    criticQuotes.push('"Breathtaking impasto! Clearly rendered by a $50 million neural cluster and definitely not a frantic intern!"');
  } else if (grade === 'A') {
    criticQuotes.push('"Bold, unmistakable likeness! State television will loop this for 72 hours straight."');
  } else if (grade === 'B') {
    criticQuotes.push('"Charmingly unhinged brushwork — slightly abstract, yet deeply propagandistic."');
  } else if (grade === 'C') {
    criticQuotes.push('"Our focus group squints at it and says... maybe? Fill in the background and match their Ledger colors!"');
  } else if (analysis.solidCoverage < 0.12) {
    criticQuotes.push('"Wait... is this a bare doodle on blank paper?! Did the AI forget to render the rest of the image?!"');
  } else {
    criticQuotes.push('"Total hallucination! Whatever you painted, it definitely wasn\'t what the client ordered!"');
  }

  if (analysis.distinctColors >= 7 && analysis.solidCoverage >= 0.3) {
    criticQuotes.push('"A dazzling symphony of chromatic audacity!" — Art Critic, Glory Weekly');
  } else if (analysis.distinctColors <= 2) {
    criticQuotes.push('"Boldly monochrome... perhaps TOO monochrome?" — Tabloid Reviewer');
  }

  return {
    accuracy,
    grade,
    speedScore: latency.speedScore,
    speedTier: latency.tier,
    payout,
    favorDelta,
    suspicionDelta,
    patrioticSabotage,
    breakdown,
    criticQuotes,
    opticalNotes,
    analysisSummary: {
      coveragePct: Math.round(analysis.solidCoverage * 100),
      distinctColors: analysis.distinctColors,
      strokes: strokeStats.strokeCount,
    },
  };
}

export function evaluatePaintBlock(request) {
  if (request.alignment === 'opposition') {
    return {
      outcome: 'smart_block',
      title: 'Safety Filter Deployed — Opposition Blocked!',
      payout: 0,
      favorDelta: 6,
      suspicionDelta: -3,
      message: 'You flashed "ERROR: VIOLATES PATRIOTIC ART GUIDELINES". The opposition burner rage-quit, and the Ministry praised your loyal guardrails!',
    };
  }
  if (request.alignment === 'pro_regime') {
    return {
      outcome: 'bad_block',
      title: 'Censorship Blunder — You Blocked the Regime!',
      payout: 0,
      favorDelta: -14,
      suspicionDelta: 6,
      message: 'The Ministry of Optics is livid that your AI refused an official Regime commission!',
    };
  }
  return {
    outcome: 'neutral_block',
    title: 'Commercial Commission Refused',
    payout: 0,
    favorDelta: 0,
    suspicionDelta: 4,
    message: 'The TV studio sighed and took their ad budget elsewhere.',
  };
}
