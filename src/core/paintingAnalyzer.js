import { resolvePortraitContext } from '../art/portraitRenderer.js';
import { defaultArtRegistry } from '../art/registry.js';

/**
 * Default warm artist canvas paper color (#f8f4ea).
 * Untouched paper pixels are excluded from painted-area measurements.
 */
export const CANVAS_PAPER_HEX = '#f8f4ea';
const PAPER_RGB = { r: 248, g: 244, b: 234 };

export function hexToRgb(hex) {
  const clean = String(hex || '#000000').replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean.padEnd(6, '0');
  const n = parseInt(full, 16);
  return {
    r: (n >> 16) & 255,
    g: (n >> 8) & 255,
    b: n & 255,
  };
}

/**
 * Weighted perceptual RGB distance (redmean approximation, 0..~765).
 */
export function colorDistance(a, b) {
  const rMean = (a.r + b.r) * 0.5;
  const dr = a.r - b.r;
  const dg = a.g - b.g;
  const db = a.b - b.b;
  return Math.sqrt(
    (2 + rMean / 256) * dr * dr +
    4 * dg * dg +
    (2 + (255 - rMean) / 256) * db * db,
  );
}

export function rgbToHsl(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
    else if (max === gn) h = ((bn - rn) / d + 2) * 60;
    else h = ((rn - gn) / d + 4) * 60;
  }
  return { h, s, l };
}

function hueDiff(h1, h2) {
  const d = Math.abs(h1 - h2) % 360;
  return d > 180 ? 360 - d : d;
}

function isPaperPixel(r, g, b, a) {
  if (a < 20) return true;
  // Untouched warm artist paper (#f8f4ea) OR blank pure-white background (#ffffff)
  if (r >= 244 && g >= 244 && b >= 244) return true;
  return colorDistance({ r, g, b }, PAPER_RGB) < 22;
}

/**
 * Perceptual HSL + RGB gated color matching.
 * Prevents false positives such as:
 *   - Bright yellow matching dark wood brown
 *   - Pure white / cream paper matching silver-grey handcuffs
 *   - Desaturated grey matching vivid chromatic colors
 */
export function matchesTargetColor(px, target, { strict = false } = {}) {
  const dist = colorDistance(px, target.rgb);

  // Achromatic target (greys, silver, black, white)
  if (target.hsl.s < 0.16) {
    const maxSat = strict ? 0.18 : 0.22;
    const maxLumDiff = strict ? 0.14 : 0.17;
    const maxDist = strict ? 58 : 70;
    if (px.hsl.s > maxSat) return false;
    if (Math.abs(px.hsl.l - target.hsl.l) > maxLumDiff) return false;
    // Never let near-pure white pretend to be metallic silver/grey
    if (target.hsl.l < 0.84 && px.hsl.l > 0.90) return false;
    return dist <= maxDist;
  }

  // Chromatic target (skin, brown, yellow, red, green, blue, purple)
  const maxHue = strict ? 20 : 26;
  const minSat = Math.max(0.14, target.hsl.s * (strict ? 0.52 : 0.44));
  const maxLumDiff = strict ? 0.17 : 0.21;
  const maxDist = strict ? 72 : 86;

  if (px.hsl.s < minSat) return false;
  if (hueDiff(px.hsl.h, target.hsl.h) > maxHue) return false;
  if (Math.abs(px.hsl.l - target.hsl.l) > maxLumDiff) return false;
  return dist <= maxDist;
}

function compileTargets(hexList) {
  return (hexList || []).map((hex) => {
    const rgb = hexToRgb(hex);
    return { hex, rgb, hsl: rgbToHsl(rgb.r, rgb.g, rgb.b) };
  });
}

/**
 * Returns the 4 signature hex colors for a generated character's portrait
 * so players can see them as clickable swatches AND the analyzer can score likeness.
 */
export function getCharacterSignatureColors(character, registry = defaultArtRegistry) {
  const ctx = resolvePortraitContext(character.portrait, registry);
  return {
    skin: ctx.skin.base,
    hair: ctx.hairColor.base,
    suit: ctx.suit.primary,
    accent: ctx.suit.accent,
    list: [
      { role: 'Skin', hex: ctx.skin.base },
      { role: 'Hair', hex: ctx.hairColor.base },
      { role: 'Outfit', hex: ctx.suit.primary },
      { role: 'Accent', hex: ctx.suit.accent },
    ],
  };
}

/**
 * Analyzes an RGBA ImageData-like object ({ data, width, height }) painted by
 * the player. Uses anti-aliasing interior consensus filtering and total-region
 * coverage denominators so stray outlines or white backgrounds never spoof scores.
 */
export function analyzePainting(imageData, {
  world = null,
  registry = defaultArtRegistry,
  sampleStep = 4,
} = {}) {
  const { data, width, height } = imageData;
  const step = Math.max(1, sampleStep);
  const nbrOffset = Math.max(1, Math.min(2, Math.floor(step / 2)));

  const regionTotals = {
    all: 0,
    center: 0,
    outer: 0,
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  };
  const regionPainted = {
    all: 0,
    center: 0,
    outer: 0,
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  };

  let solidPaintedCount = 0;
  let edgeHits = 0;
  let warmHits = 0;
  let murkyHits = 0;
  let lumSum = 0;

  const hueBuckets = new Set();
  const paintedPixels = []; // { r, g, b, hsl, nx, ny, isSolid }

  const readPx = (px, py) => {
    const cx = Math.max(0, Math.min(width - 1, px));
    const cy = Math.max(0, Math.min(height - 1, py));
    const i = (cy * width + cx) * 4;
    return { r: data[i], g: data[i + 1], b: data[i + 2], a: data[i + 3] };
  };

  for (let y = 0; y < height; y += step) {
    const ny = y / height;
    for (let x = 0; x < width; x += step) {
      const nx = x / width;
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const a = data[idx + 3];

      const inCenter = nx >= 0.20 && nx <= 0.80 && ny >= 0.10 && ny <= 0.92;
      const inOuter = nx < 0.25 || nx > 0.75 || ny < 0.22;
      const inTop = ny <= 0.52;
      const inBottom = ny >= 0.52;
      const inLeft = nx < 0.52 && ny >= 0.10 && ny <= 0.92;
      const inRight = nx > 0.48 && ny >= 0.10 && ny <= 0.92;

      regionTotals.all += 1;
      if (inCenter) regionTotals.center += 1;
      if (inOuter) regionTotals.outer += 1;
      if (inTop) regionTotals.top += 1;
      if (inBottom) regionTotals.bottom += 1;
      if (inLeft) regionTotals.left += 1;
      if (inRight) regionTotals.right += 1;

      if (isPaperPixel(r, g, b, a)) continue;

      regionPainted.all += 1;
      if (inCenter) regionPainted.center += 1;
      if (inOuter) regionPainted.outer += 1;
      if (inTop) regionPainted.top += 1;
      if (inBottom) regionPainted.bottom += 1;
      if (inLeft) regionPainted.left += 1;
      if (inRight) regionPainted.right += 1;

      // Anti-aliasing interior consensus check:
      // Real brushstrokes/fills have at least 2 cardinal neighbors that are also
      // non-paper and similar in color. 1px AA fringes against paper do not!
      const neighbors = [
        readPx(x - nbrOffset, y),
        readPx(x + nbrOffset, y),
        readPx(x, y - nbrOffset),
        readPx(x, y + nbrOffset),
      ];
      let sameColorNeighbors = 0;
      for (const nb of neighbors) {
        if (!isPaperPixel(nb.r, nb.g, nb.b, nb.a) && colorDistance({ r, g, b }, nb) <= 44) {
          sameColorNeighbors += 1;
        }
      }
      const isSolid = sameColorNeighbors >= 2;
      const hsl = rgbToHsl(r, g, b);

      paintedPixels.push({ r, g, b, hsl, nx, ny, isSolid });

      if (isSolid) {
        solidPaintedCount += 1;
        lumSum += hsl.l;

        // Quantized perceptual color bucket (ignore anti-aliased fringe noise)
        const bucket = hsl.s < 0.15
          ? `gray_${Math.floor(hsl.l * 4)}`
          : `h${Math.floor(hsl.h / 24)}_l${Math.floor(hsl.l * 3)}`;
        hueBuckets.add(bucket);

        // Heroic warm tones (reds, golds, warm oranges, vibrant yellows)
        if (hsl.s > 0.35 && ((hsl.h >= 0 && hsl.h <= 58) || hsl.h >= 335) && hsl.l >= 0.32 && hsl.l <= 0.84) {
          warmHits += 1;
        }
        // Murky / smear tones (swamp olive/mud browns, dreary desaturated darks)
        if ((hsl.h >= 58 && hsl.h <= 135 && hsl.l < 0.48 && hsl.s < 0.58) || (hsl.s < 0.18 && hsl.l < 0.44)) {
          murkyHits += 1;
        }
      }

      // Edge/detail detection against right & bottom sampled neighbor
      if (x + step < width && y + step < height) {
        const idxR = (y * width + (x + step)) * 4;
        const idxD = ((y + step) * width + x) * 4;
        const distR = colorDistance({ r, g, b }, { r: data[idxR], g: data[idxR + 1], b: data[idxR + 2] });
        const distD = colorDistance({ r, g, b }, { r: data[idxD], g: data[idxD + 1], b: data[idxD + 2] });
        if (distR > 58 || distD > 58) {
          edgeHits += 1;
        }
      }
    }
  }

  const coverage = regionTotals.all > 0 ? regionPainted.all / regionTotals.all : 0;
  const solidCoverage = regionTotals.all > 0 ? solidPaintedCount / regionTotals.all : 0;
  const centerCoverage = regionTotals.center > 0 ? regionPainted.center / regionTotals.center : 0;
  const outerCoverage = regionTotals.outer > 0 ? regionPainted.outer / regionTotals.outer : 0;
  const leftCoverage = regionTotals.left > 0 ? regionPainted.left / regionTotals.left : 0;
  const rightCoverage = regionTotals.right > 0 ? regionPainted.right / regionTotals.right : 0;
  const edgeDensity = regionPainted.all > 0 ? edgeHits / regionPainted.all : 0;
  const warmRatio = solidPaintedCount > 0 ? warmHits / solidPaintedCount : 0;
  const murkyRatio = solidPaintedCount > 0 ? murkyHits / solidPaintedCount : 0;
  const meanLuminance = solidPaintedCount > 0 ? lumSum / solidPaintedCount : 0.95;

  function inRegionCheck(px, region) {
    if (region === 'center') return px.nx >= 0.20 && px.nx <= 0.80 && px.ny >= 0.10 && px.ny <= 0.92;
    if (region === 'outer') return px.nx < 0.25 || px.nx > 0.75 || px.ny < 0.22;
    if (region === 'top') return px.ny <= 0.52;
    if (region === 'bottom') return px.ny >= 0.52;
    if (region === 'left') return px.nx < 0.52 && px.ny >= 0.10 && px.ny <= 0.92;
    if (region === 'right') return px.nx > 0.48 && px.ny >= 0.10 && px.ny <= 0.92;
    return true;
  }

  /**
   * Computes perceptual, anti-aliasing-immune color match metrics within a region.
   * Crucially returns `areaRatio` (matched solid pixels / TOTAL region area),
   * so 5 stray outline pixels on an empty white canvas can NEVER score 100%.
   */
  function regionColorMatch(hexList, region = 'all', { strict = false } = {}) {
    const totalArea = regionTotals[region] || regionTotals.all || 1;
    const paintedInReg = regionPainted[region] || 0;
    if (!hexList?.length || paintedPixels.length === 0) {
      return { areaRatio: 0, paintedRatio: 0, count: 0, distinctMatched: 0, meanY: 0.5, primaryAreaRatio: 0 };
    }

    const targets = compileTargets(hexList);
    const perTargetHits = new Array(targets.length).fill(0);
    let hits = 0;
    let ySum = 0;

    for (const px of paintedPixels) {
      if (!px.isSolid) continue;
      if (!inRegionCheck(px, region)) continue;

      let matchedAny = false;
      for (let tIdx = 0; tIdx < targets.length; tIdx++) {
        if (matchesTargetColor(px, targets[tIdx], { strict })) {
          perTargetHits[tIdx] += 1;
          matchedAny = true;
        }
      }
      if (matchedAny) {
        hits += 1;
        ySum += px.ny;
      }
    }

    const minClusterPx = Math.max(6, Math.round(totalArea * 0.004));
    const distinctMatched = perTargetHits.filter((c) => c >= minClusterPx).length;

    return {
      areaRatio: hits / totalArea,
      paintedRatio: paintedInReg > 0 ? hits / paintedInReg : 0,
      count: hits,
      distinctMatched,
      meanY: hits > 0 ? ySum / hits : 0.5,
      primaryAreaRatio: (perTargetHits[0] || 0) / totalArea,
    };
  }

  /**
   * Computes what share of solid painted pixels belong to ANY relevant color
   * in the brief (character palettes, scene colors, detail colors, or comic ink/white).
   */
  function computePaletteRelevance(allowedHexList) {
    if (solidPaintedCount === 0) return 0;
    const targets = compileTargets([
      ...allowedHexList,
      '#1c1b29', // comic ink outlines always allowed
      '#000000',
    ]);
    let relevant = 0;
    for (const px of paintedPixels) {
      if (!px.isSolid) continue;
      // Ignore pure white paper-like fills if white isn't explicitly requested
      if (targets.some((t) => matchesTargetColor(px, t, { strict: false }))) {
        relevant += 1;
      }
    }
    return relevant / solidPaintedCount;
  }

  /**
   * Evaluates how well a specific character's skin, hair, and outfit colors
   * appear as real solid painted forms inside their assigned zone.
   */
  function scoreCharacterLikeness(character, region = 'center') {
    const sig = getCharacterSignatureColors(character, registry);
    const skinHit = regionColorMatch([sig.skin], region, { strict: false });
    const hairHit = regionColorMatch([sig.hair], region, { strict: false });
    const suitHit = regionColorMatch([sig.suit, sig.accent], region, { strict: false });

    // Require genuine filled area in the subject zone (not tiny stray specks!)
    const skinFrac = Math.min(1, skinHit.areaRatio / 0.045);
    const hairFrac = Math.min(1, hairHit.areaRatio / 0.028);
    const suitFrac = Math.min(1, suitHit.areaRatio / 0.055);

    const hasSkin = skinHit.areaRatio >= 0.022;
    const hasHair = hairHit.areaRatio >= 0.015;
    const hasSuit = suitHit.areaRatio >= 0.028;

    // Gentle portrait anatomy bonus: hair generally sits above outfit!
    const anatomyBonus = (hasHair && hasSuit && hairHit.meanY < suitHit.meanY) ? 0.08 : 0;

    const rawScore = 0.40 * skinFrac + 0.26 * hairFrac + 0.34 * suitFrac + anatomyBonus;
    // Cap score if only 1 feature matched (e.g. a single yellow blob matching blonde hair alone)
    const matchedCount = (hasSkin ? 1 : 0) + (hasHair ? 1 : 0) + (hasSuit ? 1 : 0);
    const cappedScore = matchedCount === 0
      ? Math.min(0.18, rawScore)
      : matchedCount === 1
        ? Math.min(0.42, rawScore)
        : Math.min(1, rawScore);

    return {
      characterId: character.id,
      score: cappedScore,
      matchedCount,
      matchedParts: { skin: hasSkin, hair: hasHair, outfit: hasSuit },
      areaRatios: { skin: skinHit.areaRatio, hair: hairHit.areaRatio, outfit: suitHit.areaRatio },
    };
  }

  let characterMatches = [];
  if (world?.cast?.length) {
    characterMatches = world.cast
      .map((c) => scoreCharacterLikeness(c, 'center'))
      .sort((a, b) => b.score - a.score);
  }

  return {
    coverage,
    solidCoverage,
    centerCoverage,
    outerCoverage,
    leftCoverage,
    rightCoverage,
    edgeDensity,
    distinctColors: hueBuckets.size,
    warmRatio,
    murkyRatio,
    meanLuminance,
    paintedSamples: regionPainted.all,
    solidPaintedCount,
    regionColorMatch,
    computePaletteRelevance,
    scoreCharacterLikeness,
    characterMatches,
  };
}
