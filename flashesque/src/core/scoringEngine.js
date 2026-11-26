import { defaultArtRegistry } from '../art/registry.js';

/**
 * Evaluates a delivered Slopaganda composition on:
 *  1. Accuracy to the client's prompt (0..100%)
 *  2. Speed / Latency SLA score (0..100%)
 *  3. Cash Payout ($)
 *  4. Regime Favor impact (based on actual rendered optics + client alignment!)
 *  5. Human Suspicion impact
 */

function sentimentScore(sentiment) {
  if (sentiment === 'heroic') return 1;
  if (sentiment === 'humiliating') return -1;
  return 0;
}

function expressionSentiment(expression) {
  if (expression === 'heroic') return 1;
  if (expression === 'panicked' || expression === 'clown') return -1;
  return 0;
}

export function evaluateDelivery({
  request,
  composition,
  elapsedSeconds,
  world,
  registry = defaultArtRegistry,
}) {
  const req = request.requirements;
  const items = composition.items || [];
  const charItems = items.filter((i) => i.kind === 'character');
  const propItems = items.filter((i) => i.kind === 'prop');

  const bgAsset = registry.getAsset('backgrounds', composition.backgroundId);
  const filterAsset = registry.getAsset('filters', composition.filterId);
  const stampAsset = registry.getAsset('stamps', composition.stampId);

  const breakdown = [];
  let earnedPoints = 0;
  let maxPoints = 0;

  // 1. Subject & Pose accuracy (55 pts total across required subjects)
  const perSubjectTotal = 55 / Math.max(1, req.subjects.length);
  const subjectIdWeight = perSubjectTotal * 0.62;
  const poseWeight = perSubjectTotal * 0.38;

  for (const reqSub of req.subjects) {
    maxPoints += perSubjectTotal;
    const matchedItem = charItems.find((ci) => ci.characterId === reqSub.characterId);
    if (matchedItem) {
      earnedPoints += subjectIdWeight;
      const poseAsset = registry.getAsset('poses', matchedItem.poseId);
      let poseScore = 0;
      let poseNote = 'Pose mismatch';
      if (matchedItem.poseId === reqSub.poseId) {
        poseScore = poseWeight;
        poseNote = `Exact pose (${poseAsset?.label || reqSub.poseLabel})`;
      } else if (poseAsset && poseAsset.sentiment === reqSub.sentiment) {
        poseScore = poseWeight * 0.7;
        poseNote = `Right vibe (${poseAsset.label})`;
      } else if (reqSub.sentiment === 'neutral') {
        poseScore = poseWeight * 0.55;
        poseNote = `Acceptable pose (${poseAsset?.label || 'Custom'})`;
      }
      earnedPoints += poseScore;
      breakdown.push({
        label: `Subject: ${reqSub.characterLabel}`,
        status: poseScore >= poseWeight * 0.9 ? 'hit' : 'partial',
        note: `Correct person! ${poseNote}.`,
      });
    } else {
      // Check if they put someone from the same faction at least
      const reqChar = world.castById.get(reqSub.characterId);
      const sameFaction = charItems.find((ci) => {
        const c = world.castById.get(ci.characterId);
        return c && reqChar && c.faction === reqChar.faction;
      });
      if (sameFaction) {
        earnedPoints += subjectIdWeight * 0.25;
        const wrongChar = world.castById.get(sameFaction.characterId);
        breakdown.push({
          label: `Subject: ${reqSub.characterLabel}`,
          status: 'miss',
          note: `Wrong person! You drew ${wrongChar?.name} instead of ${reqSub.characterLabel}.`,
        });
      } else {
        breakdown.push({
          label: `Subject: ${reqSub.characterLabel}`,
          status: 'miss',
          note: `Missing ${reqSub.characterLabel}! Check the People's Ledger.`,
        });
      }
    }
  }

  // 2. Background accuracy (18 pts)
  maxPoints += 18;
  if (composition.backgroundId === req.backgroundId) {
    earnedPoints += 18;
    breakdown.push({
      label: `Backdrop: ${req.backgroundLabel}`,
      status: 'hit',
      note: 'Spot-on scenery!',
    });
  } else if (bgAsset && bgAsset.sentiment === req.backgroundSentiment) {
    earnedPoints += 11;
    breakdown.push({
      label: `Backdrop: ${req.backgroundLabel}`,
      status: 'partial',
      note: `Close vibe (${bgAsset.label}), requested ${req.backgroundLabel}.`,
    });
  } else {
    breakdown.push({
      label: `Backdrop: ${req.backgroundLabel}`,
      status: 'miss',
      note: `Wrong backdrop (${bgAsset?.label || 'None'}).`,
    });
  }

  // 3. Props accuracy (15 pts)
  if (req.propIds?.length) {
    maxPoints += 15;
    const perProp = 15 / req.propIds.length;
    for (let i = 0; i < req.propIds.length; i++) {
      const reqPropId = req.propIds[i];
      const reqPropAsset = registry.getAsset('props', reqPropId);
      const exactProp = propItems.find((pi) => pi.propId === reqPropId);
      if (exactProp) {
        earnedPoints += perProp;
        breakdown.push({
          label: `Prop: ${req.propLabels[i]}`,
          status: 'hit',
          note: 'Included!',
        });
      } else {
        // Partial credit if any prop shares a tag or sentiment
        const relatedProp = propItems.find((pi) => {
          const p = registry.getAsset('props', pi.propId);
          return p && reqPropAsset && (
            p.sentiment === reqPropAsset.sentiment ||
            p.tags?.some((t) => reqPropAsset.tags?.includes(t))
          );
        });
        if (relatedProp) {
          earnedPoints += perProp * 0.55;
          breakdown.push({
            label: `Prop: ${req.propLabels[i]}`,
            status: 'partial',
            note: 'Similar prop used.',
          });
        } else {
          breakdown.push({
            label: `Prop: ${req.propLabels[i]}`,
            status: 'miss',
            note: `Missing ${req.propLabels[i]}.`,
          });
        }
      }
    }
  }

  // 4. Filter & Stamp polish (12 pts)
  const hasFilterReq = Boolean(req.filterId);
  const hasStampReq = Boolean(req.stampId);
  const polishWeight = 12;
  if (hasFilterReq || hasStampReq) {
    maxPoints += polishWeight;
    const parts = (hasFilterReq ? 1 : 0) + (hasStampReq ? 1 : 0);
    const each = polishWeight / parts;

    if (hasFilterReq) {
      const reqFilter = registry.getAsset('filters', req.filterId);
      if (composition.filterId === req.filterId) {
        earnedPoints += each;
        breakdown.push({ label: `Filter: ${req.filterLabel}`, status: 'hit', note: 'Exact AI aesthetic!' });
      } else if (filterAsset && reqFilter && filterAsset.sentiment === reqFilter.sentiment && filterAsset.id !== 'filter_none') {
        earnedPoints += each * 0.6;
        breakdown.push({ label: `Filter: ${req.filterLabel}`, status: 'partial', note: 'Close filter vibe.' });
      } else {
        breakdown.push({ label: `Filter: ${req.filterLabel}`, status: 'miss', note: `Wanted ${req.filterLabel}.` });
      }
    }

    if (hasStampReq) {
      const reqStamp = registry.getAsset('stamps', req.stampId);
      if (composition.stampId === req.stampId) {
        earnedPoints += each;
        breakdown.push({ label: `Banner: ${req.stampLabel}`, status: 'hit', note: 'Banner nailed!' });
      } else if (stampAsset && reqStamp && stampAsset.sentiment === reqStamp.sentiment && stampAsset.id !== 'stamp_none') {
        earnedPoints += each * 0.6;
        breakdown.push({ label: `Banner: ${req.stampLabel}`, status: 'partial', note: 'Similar slogan tone.' });
      } else {
        breakdown.push({ label: `Banner: ${req.stampLabel}`, status: 'miss', note: `Wanted "${req.stampLabel}".` });
      }
    }
  }

  // Comedy Easter Egg: adding 6-finger AI hand lowers Human Suspicion!
  const hasSixFingers = propItems.some((p) => p.propId === 'prop_six_fingers');

  const accuracy = maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 100) : 0;

  // Speed / Latency calculation
  const clampedElapsed = Math.max(1, Math.min(request.timeLimit, elapsedSeconds));
  const timeLeftRatio = Math.max(0, (request.timeLimit - clampedElapsed) / request.timeLimit);
  const speedScore = Math.round(timeLeftRatio * 100);
  let speedTier = 'Acceptable Latency';
  if (timeLeftRatio >= 0.65) speedTier = 'Blazing GPU Speed!';
  else if (timeLeftRatio >= 0.35) speedTier = 'Fast Inference';
  else if (timeLeftRatio < 0.15) speedTier = 'Suspiciously Slow...';

  // Payout calculation
  let payout = 0;
  if (accuracy >= 85) {
    payout = Math.round(request.basePayout * (0.95 + accuracy / 400) + request.basePayout * 0.25 * timeLeftRatio);
  } else if (accuracy >= 55) {
    payout = Math.round(request.basePayout * (accuracy / 100) + request.basePayout * 0.12 * timeLeftRatio);
  } else if (accuracy >= 30) {
    payout = Math.round(request.basePayout * (accuracy / 140));
  } else {
    payout = 0;
  }

  // Regime Optics Evaluation (inspects ACTUAL rendered image content!)
  const sceneBgSent = sentimentScore(bgAsset?.sentiment);
  const stampSent = sentimentScore(stampAsset?.sentiment);
  const propSentSum = propItems.reduce((acc, pi) => {
    const p = registry.getAsset('props', pi.propId);
    return acc + sentimentScore(p?.sentiment);
  }, 0);

  let favorDelta = 0;
  let opticalNotes = [];
  let leaderGlorified = false;
  let leaderHumiliated = false;
  let oppositionGlorified = false;

  for (const ci of charItems) {
    const character = world.castById.get(ci.characterId);
    if (!character) continue;
    const poseAsset = registry.getAsset('poses', ci.poseId);
    const charTone = sentimentScore(poseAsset?.sentiment) * 2
      + expressionSentiment(ci.expression)
      + sceneBgSent
      + stampSent
      + Math.max(-1, Math.min(1, propSentSum));

    if (character.role === 'supreme_leader') {
      if (charTone >= 1) {
        leaderGlorified = true;
        favorDelta += 9;
        opticalNotes.push(`The Ministry loved your glorious depiction of ${character.name}! (+9 Favor)`);
      } else if (charTone <= -1) {
        leaderHumiliated = true;
        favorDelta -= 24;
        opticalNotes.push(`TREASONOUS OPTICS! Mocking ${character.name} enraged the Palace! (-24 Favor)`);
      }
    } else if (character.role === 'regime_minister' || character.role === 'media_loyal') {
      if (charTone >= 1) {
        favorDelta += 5;
        opticalNotes.push(`Positive spin for ${character.name} pleased the Party. (+5 Favor)`);
      } else if (charTone <= -1) {
        favorDelta -= 14;
        opticalNotes.push(`Humiliating ${character.name} angered Ruling Party officials! (-14 Favor)`);
      }
    } else if (character.faction === 'opposition' || character.role === 'media_dissident') {
      if (charTone <= -1) {
        favorDelta += 7;
        opticalNotes.push(`Smearing ${character.name} delighted State TV! (+7 Favor)`);
      } else if (charTone >= 1) {
        oppositionGlorified = true;
        favorDelta -= 16;
        opticalNotes.push(`Favorable imagery of opposition figure ${character.name} soured Leadership! (-16 Favor)`);
      }
    } else if (character.role === 'foreign_rival') {
      if (charTone <= -1) {
        favorDelta += 5;
        opticalNotes.push(`Mocking rival ${character.name} boosted patriotic pride! (+5 Favor)`);
      } else if (charTone >= 1) {
        favorDelta -= 8;
        opticalNotes.push(`Flattering rival ${character.name} raised eyebrows at Foreign Affairs. (-8 Favor)`);
      }
    }
  }

  // Special case: Patriotic Hallucination (Sabotaging an opposition request to praise the Leader!)
  let patrioticSabotage = false;
  if (request.alignment === 'opposition' && leaderGlorified && !leaderHumiliated && !oppositionGlorified) {
    patrioticSabotage = true;
    favorDelta += 6;
    payout = 0;
    opticalNotes.push('PATRIOTIC HALLUCINATION! You hijacked an opposition prompt to glorify the Leader! (+6 Bonus Favor, $0 client pay)');
  } else if (request.alignment === 'opposition' && accuracy >= 50) {
    // Delivering accurate opposition slopaganda always carries a leak penalty
    favorDelta -= 8;
    opticalNotes.push('The Ministry traced viral opposition slop back to SlopCorp servers! (-8 Favor)');
  } else if (request.alignment === 'pro_regime' && accuracy < 35) {
    favorDelta -= 10;
    opticalNotes.push('Ministry of Optics is furious about this terrible unusable image! (-10 Favor)');
  }

  // Human Suspicion calculation
  let suspicionDelta = 0;
  if (charItems.length === 0) {
    suspicionDelta += 14;
    opticalNotes.push('You delivered a picture with nobody in it! Clients think the AI is broken. (+14 Suspicion)');
  } else if (accuracy >= 75 && timeLeftRatio >= 0.35) {
    suspicionDelta -= 5;
  } else if (timeLeftRatio < 0.15) {
    suspicionDelta += 9;
    opticalNotes.push('Clients noticed the painfully slow "human-speed" rendering. (+9 Suspicion)');
  } else if (accuracy < 40 && !patrioticSabotage) {
    suspicionDelta += 8;
  }

  if (hasSixFingers) {
    suspicionDelta -= 6;
    opticalNotes.push('6-Finger AI Hand fooled everyone into believing it is genuine neural slop! (-6 Suspicion)');
  }

  return {
    accuracy,
    speedScore,
    speedTier,
    payout,
    favorDelta,
    suspicionDelta,
    patrioticSabotage,
    hasSixFingers,
    breakdown,
    opticalNotes,
    grade: accuracy >= 88 ? 'S' : accuracy >= 74 ? 'A' : accuracy >= 56 ? 'B' : accuracy >= 35 ? 'C' : 'F',
  };
}

export function evaluateBlock(request) {
  if (request.alignment === 'opposition') {
    return {
      outcome: 'smart_block',
      title: 'Safety Filter Deployed — Opposition Blocked!',
      payout: 0,
      favorDelta: 5,
      suspicionDelta: -3,
      message: 'You flashed "ERROR: VIOLATES PATRIOTIC SAFETY POLICY". The underground client rage-quit, and the Ministry praised your loyal content guardrails!',
    };
  }
  if (request.alignment === 'pro_regime') {
    return {
      outcome: 'bad_block',
      title: 'Censorship Blunder — You Blocked the Regime!',
      payout: 0,
      favorDelta: -14,
      suspicionDelta: 7,
      message: 'The Ministry of Optics is livid that your "woke GPU" refused an official order! The Minister is screaming on the hotline.',
    };
  }
  return {
    outcome: 'neutral_block',
    title: 'Commercial Prompt Refused',
    payout: 0,
    favorDelta: 0,
    suspicionDelta: 5,
    message: 'The ad agency complained about an over-sensitive safety filter and left a 1-star review.',
  };
}

export function evaluateTimeout(request) {
  const favorDelta = request.alignment === 'pro_regime' ? -12 : 0;
  return {
    outcome: 'timeout',
    title: '504 GATEWAY TIMEOUT — SLA Missed!',
    payout: 0,
    favorDelta,
    suspicionDelta: 15,
    message: request.alignment === 'pro_regime'
      ? 'The prompt timed out! The Ministry is furious, and tech bloggers are asking why your GPU cluster froze.'
      : 'The client timed out waiting for inference and posted "Is SlopCorp just one guy drawing by hand?"',
  };
}
