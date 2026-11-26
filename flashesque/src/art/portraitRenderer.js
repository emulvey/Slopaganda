import { defaultArtRegistry, renderArtAsset } from './registry.js';
import { INK } from './packs/cartoonPack/palettes.js';

/**
 * Renders modular cartoon expression overrides (used on the Slop Studio canvas
 * when the player tweaks a character's expression to match a prompt).
 */
function renderExpressionOverride(expression, { hairColor }) {
  switch (expression) {
    case 'heroic':
      return `
        <path d="M68 78 L92 82" stroke="${hairColor.base}" stroke-width="6" stroke-linecap="round"/>
        <path d="M132 78 L108 82" stroke="${hairColor.base}" stroke-width="6" stroke-linecap="round"/>
        <ellipse cx="81" cy="94" rx="9" ry="7.5" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
        <circle cx="82" cy="94" r="4.2" fill="${INK}"/>
        <circle cx="84" cy="92" r="2" fill="#ffffff"/>
        <ellipse cx="119" cy="94" rx="9" ry="7.5" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
        <circle cx="118" cy="94" r="4.2" fill="${INK}"/>
        <circle cx="120" cy="92" r="2" fill="#ffffff"/>
        <path d="M78 122 Q100 144 122 122 Z" fill="#ffffff" stroke="${INK}" stroke-width="3.5"/>
        <path d="M126 116 L130 124 L138 128 L130 132 L126 140 L122 132 L114 128 L122 124 Z" fill="#fef08a" stroke="${INK}" stroke-width="1.5"/>
      `;
    case 'panicked':
      return `
        <path d="M68 84 Q80 72 92 78" fill="none" stroke="${hairColor.base}" stroke-width="5" stroke-linecap="round"/>
        <path d="M108 78 Q120 72 132 84" fill="none" stroke="${hairColor.base}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="81" cy="95" r="10" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
        <circle cx="81" cy="95" r="2.8" fill="${INK}"/>
        <circle cx="119" cy="95" r="10" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
        <circle cx="119" cy="95" r="2.8" fill="${INK}"/>
        <!-- Tears -->
        <path d="M74 104 Q70 120 74 134" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
        <path d="M126 104 Q130 120 126 134" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
        <!-- Wailing mouth -->
        <path d="M84 134 Q100 118 116 134 Q100 144 84 134 Z" fill="#591922" stroke="${INK}" stroke-width="3.5"/>
      `;
    case 'angry':
      return `
        <path d="M66 74 L94 87" stroke="${hairColor.base}" stroke-width="7" stroke-linecap="round"/>
        <path d="M134 74 L106 87" stroke="${hairColor.base}" stroke-width="7" stroke-linecap="round"/>
        <path d="M71 96 L91 93 Q86 103 71 96 Z" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
        <circle cx="82" cy="97" r="3.4" fill="${INK}"/>
        <path d="M129 96 L109 93 Q114 103 129 96 Z" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
        <circle cx="118" cy="97" r="3.4" fill="${INK}"/>
        <rect x="82" y="122" width="36" height="15" rx="4" fill="#ffffff" stroke="${INK}" stroke-width="3.5"/>
        <line x1="84" y1="129.5" x2="116" y2="129.5" stroke="${INK}" stroke-width="2.5"/>
      `;
    case 'clown':
      return `
        <path d="M68 78 Q80 68 92 78" fill="none" stroke="${hairColor.base}" stroke-width="5" stroke-linecap="round"/>
        <path d="M108 78 Q120 68 132 78" fill="none" stroke="${hairColor.base}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="81" cy="95" r="9.5" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
        <circle cx="85" cy="93" r="4" fill="${INK}"/>
        <circle cx="119" cy="95" r="9.5" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
        <circle cx="115" cy="98" r="4" fill="${INK}"/>
        <circle cx="100" cy="110" r="10" fill="#ef4444" stroke="${INK}" stroke-width="3"/>
        <circle cx="97" cy="107" r="3" fill="#ffffff" opacity="0.7"/>
        <path d="M80 125 Q100 144 120 125" fill="none" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
        <path d="M84 126 Q100 139 116 126" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      `;
    default:
      return null;
  }
}

export function resolvePortraitContext(portrait, registry = defaultArtRegistry) {
  const skinTones = registry.getPalette('skinTones');
  const hairColors = registry.getPalette('hairColors');
  const suitColors = registry.getPalette('suitColors');

  const skin = skinTones.find((s) => s.id === portrait.skinTone) || skinTones[0] || {
    base: '#f7cca8',
    shadow: '#dba279',
    blush: '#ec968b',
  };
  const hairColor = hairColors.find((h) => h.id === portrait.hairColor) || hairColors[0] || {
    base: '#222230',
    highlight: '#43435c',
  };
  const suit = suitColors.find((s) => s.id === portrait.suitColor) || suitColors[0] || {
    primary: '#223254',
    secondary: '#17223a',
    accent: '#d9383a',
  };

  return { skin, hairColor, suit };
}

/**
 * Renders the inner SVG layers of a character's portrait (in 200x200 space).
 * `mode`:
 *   - 'bust': full ledger portrait (bg, shoulders/outfit, neck, head, face, hair, accessories)
 *   - 'head': head-only markup for mounting onto scene Pose bodies!
 */
export function renderPortraitMarkup(portrait, {
  registry = defaultArtRegistry,
  mode = 'bust',
  expression = 'default',
} = {}) {
  const ctx = resolvePortraitContext(portrait, registry);

  const headAsset = registry.getAsset('headShapes', portrait.headShape);
  const earsAsset = registry.getAsset('ears', portrait.ears);
  const hairAsset = registry.getAsset('hair', portrait.hair);
  const browAsset = registry.getAsset('eyebrows', portrait.eyebrows);
  const eyesAsset = registry.getAsset('eyes', portrait.eyes);
  const noseAsset = registry.getAsset('noses', portrait.nose);
  const mouthAsset = registry.getAsset('mouths', portrait.mouth);
  const fhAsset = registry.getAsset('facialHair', portrait.facialHair);
  const accAsset = registry.getAsset('accessories', portrait.accessory);
  const outfitAsset = registry.getAsset('outfits', portrait.outfit);

  const bgMarkup = mode === 'bust'
    ? `<rect width="200" height="200" fill="${portrait.bgColor || '#d9e6f2'}"/>
       <circle cx="100" cy="108" r="78" fill="#ffffff" opacity="0.25"/>`
    : '';

  const neckAndOutfit = mode === 'bust'
    ? `
      <rect x="82" y="132" width="36" height="34" rx="10" fill="${ctx.skin.shadow}" stroke="${INK}" stroke-width="3.5"/>
      ${renderArtAsset(outfitAsset, ctx)}
    `
    : `
      <rect x="85" y="136" width="30" height="24" rx="9" fill="${ctx.skin.shadow}" stroke="${INK}" stroke-width="3.5"/>
    `;

  const expressionSvg = renderExpressionOverride(expression, ctx);
  const faceFeatures = expressionSvg
    ? `
      ${expression === 'clown' ? '' : renderArtAsset(noseAsset, ctx)}
      ${expressionSvg}
      ${renderArtAsset(fhAsset, ctx)}
    `
    : `
      ${renderArtAsset(browAsset, ctx)}
      ${renderArtAsset(eyesAsset, ctx)}
      ${renderArtAsset(noseAsset, ctx)}
      ${renderArtAsset(mouthAsset, ctx)}
      ${renderArtAsset(fhAsset, ctx)}
    `;

  // Render order: bg -> outfit/neck -> ears -> head -> face -> hair -> accessories
  return `
    ${bgMarkup}
    ${neckAndOutfit}
    ${renderArtAsset(earsAsset, ctx)}
    ${renderArtAsset(headAsset, ctx)}
    ${faceFeatures}
    ${renderArtAsset(hairAsset, ctx)}
    ${renderArtAsset(accAsset, ctx)}
  `;
}

/**
 * Convenience helper returning a complete standalone <svg> element string
 * suitable for the People's Ledger or cards.
 */
export function renderPortraitSVG(portrait, options = {}) {
  const { className = 'portrait-svg', ...rest } = options;
  const inner = renderPortraitMarkup(portrait, { mode: 'bust', ...rest });
  return `<svg class="${className}" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}
