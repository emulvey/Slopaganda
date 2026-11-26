import { getCharacterSignatureColors } from './paintingAnalyzer.js';
import { defaultArtRegistry } from '../art/registry.js';

/**
 * Generates Passpartout-style Freeform Painting Slopaganda Commissions.
 * Each prompt specifies:
 *   - Subject(s) from the randomized People's Ledger
 *   - Scene setting & expected backdrop colors/mood
 *   - A signature detail / prop accent to paint
 *   - Generous Par Time (never times out — only impacts speed bonus!)
 */

export const PAINT_SCENES = [
  {
    id: 'scene_golden_sunset',
    label: 'Blazing Golden Sunset',
    sentiment: 'heroic',
    description: 'a blazing golden-orange sunset sky',
    region: 'outer',
    targetColors: ['#ffb627', '#ff6b35', '#facc15', '#ffe58f'],
    colorHint: 'Gold & Sunset Orange',
  },
  {
    id: 'scene_crimson_parade',
    label: 'Crimson Military Parade',
    sentiment: 'heroic',
    description: 'a grand crimson-and-gold parade plaza',
    region: 'outer',
    targetColors: ['#dc2626', '#991b1b', '#facc15', '#7ec4e8'],
    colorHint: 'Regime Red & Gold',
  },
  {
    id: 'scene_booming_economy',
    label: 'Skyrocketing Green Chart',
    sentiment: 'heroic',
    description: 'a dark blue financial chart with soaring bright green arrows',
    region: 'outer',
    targetColors: ['#0f293a', '#1d4ed8', '#22c55e', '#4ade80'],
    colorHint: 'Deep Blue & Stonks Green',
  },
  {
    id: 'scene_moon_base',
    label: 'Patriotic Moon Landing',
    sentiment: 'heroic',
    description: 'the starry midnight-blue sky and silver moon surface',
    region: 'outer',
    targetColors: ['#0d1329', '#1e293b', '#cbd5e1', '#94a3b8'],
    colorHint: 'Space Navy & Moon Silver',
  },
  {
    id: 'scene_victory_stadium',
    label: 'Royal Blue Victory Podium',
    sentiment: 'heroic',
    description: 'a bright royal-blue stadium with a golden #1 podium',
    region: 'outer',
    targetColors: ['#1e3a8a', '#2563eb', '#facc15', '#fef08a'],
    colorHint: 'Royal Blue & Podium Gold',
  },
  {
    id: 'scene_burning_dumpster',
    label: 'Burning Dumpster Alley',
    sentiment: 'humiliating',
    description: 'a dark alley with a green dumpster engulfed in bright orange flames',
    region: 'outer',
    targetColors: ['#2f6f4e', '#f97316', '#3a2f3d', '#facc15'],
    colorHint: 'Dumpster Green, Dark Alley & Flame Orange',
  },
  {
    id: 'scene_corrupt_swamp',
    label: 'Murky Swamp of Shame',
    sentiment: 'humiliating',
    description: 'a murky olive-green swamp with muddy brown banks',
    region: 'outer',
    targetColors: ['#4f5d2f', '#7c8a65', '#6b4226', '#9fb854'],
    colorHint: 'Swamp Olive & Mud Brown',
  },
  {
    id: 'scene_scandal_court',
    label: 'Wood-Paneled Scandal Dock',
    sentiment: 'humiliating',
    description: 'a gloomy brown courtroom dock under harsh spotlight',
    region: 'outer',
    targetColors: ['#6b4226', '#4a2c16', '#8b5a2b', '#334155'],
    colorHint: 'Courtroom Wood Brown & Shadow',
  },
  {
    id: 'scene_news_studio',
    label: 'Breaking News TV Studio',
    sentiment: 'neutral',
    description: 'a slick blue-and-red Breaking News TV studio backdrop',
    region: 'outer',
    targetColors: ['#1d3557', '#38bdf8', '#dc2626', '#0f172a'],
    colorHint: 'Broadcast Blue & Red Chyron',
  },
];

export const PAINT_DETAILS = [
  {
    id: 'detail_gold_medals',
    label: 'Shiny Gold Medals / Crown',
    sentiment: 'heroic',
    promptText: 'gleaming golden medals or a crown',
    targetColors: ['#facc15', '#eab308', '#fef08a'],
    colorHint: 'Gold / Yellow',
  },
  {
    id: 'detail_cash_sacks',
    label: 'Stacks of Green Cash',
    sentiment: 'neutral',
    promptText: 'big stacks of green cash',
    targetColors: ['#22c55e', '#15803d', '#4ade80'],
    colorHint: 'Money Green',
  },
  {
    id: 'detail_laser_eyes',
    label: 'Glowing Red Laser Eyes',
    sentiment: 'heroic',
    promptText: 'blazing red laser beams shooting from their eyes',
    targetColors: ['#ef4444', '#dc2626', '#f97316'],
    colorHint: 'Laser Red',
  },
  {
    id: 'detail_hero_cape',
    label: 'Flowing Crimson Cape',
    sentiment: 'heroic',
    promptText: 'a dramatic flowing red hero cape',
    targetColors: ['#dc2626', '#b91c1c', '#ef4444'],
    colorHint: 'Hero Red',
  },
  {
    id: 'detail_clown_makeup',
    label: 'Red Clown Nose & Rainbow Wig',
    sentiment: 'humiliating',
    promptText: 'a bright red clown nose and goofy colorful clown wig',
    targetColors: ['#ef4444', '#a855f7', '#38bdf8', '#facc15'],
    colorHint: 'Clown Red + Bright Circus Colors',
  },
  {
    id: 'detail_tears',
    label: 'Fountains of Blue Tears',
    sentiment: 'humiliating',
    promptText: 'dramatic streams of bright blue crybaby tears',
    targetColors: ['#38bdf8', '#2563eb', '#60a5fa'],
    colorHint: 'Tear Cyan / Blue',
  },
  {
    id: 'detail_handcuffs',
    label: 'Cold Silver Handcuffs',
    sentiment: 'humiliating',
    promptText: 'chunky metallic grey/silver handcuffs',
    targetColors: ['#cbd5e1', '#94a3b8', '#64748b'],
    colorHint: 'Steel Silver / Grey',
  },
  {
    id: 'detail_fire_chaos',
    label: 'Bright Orange Flames',
    sentiment: 'humiliating',
    promptText: 'raging orange-and-yellow disaster flames',
    targetColors: ['#f97316', '#ea580c', '#facc15'],
    colorHint: 'Fire Orange',
  },
  {
    id: 'detail_press_mics',
    label: 'Swarm of TV Microphones',
    sentiment: 'neutral',
    promptText: 'colorful red/blue press microphones',
    targetColors: ['#dc2626', '#2563eb', '#facc15'],
    colorHint: 'Mic Red / Blue / Gold',
  },
];

const HEROIC_ACTIONS = [
  'flexing heroically with gigantic muscles',
  'riding a majestic screaming eagle',
  'pointing triumphantly toward a glorious future',
  'lounging royally on a golden throne',
  'hoisting a giant #1 victory trophy',
];

const SMEAR_ACTIONS = [
  'sobbing pathetically inside a metal trash can',
  'dressed as a ridiculous circus clown',
  'fleeing in total cowardice with sweat flying everywhere',
  'caught red-handed sweating at a scandal inquiry',
];

function pickRef(rng, character, preferAliasChance = 0.55) {
  if (rng.chance(preferAliasChance) && character.aliases?.length) {
    return rng.pick(character.aliases);
  }
  return `${character.name} (${character.title})`;
}

export function generatePaintRequest(world, orderNumber, rng, registry = defaultArtRegistry) {
  const { nation, cast } = world;
  const leader = cast.find((c) => c.role === 'supreme_leader');
  const ministers = cast.filter((c) => c.role === 'regime_minister');
  const opposition = cast.filter((c) => c.role === 'opposition');
  const rival = cast.find((c) => c.role === 'foreign_rival');
  const ally = cast.find((c) => c.role === 'foreign_ally');
  const loyalAnchor = cast.find((c) => c.role === 'media_loyal');
  const tabloidPundit = cast.find((c) => c.role === 'media_tabloid');
  const dissidentReporter = cast.find((c) => c.role === 'media_dissident');

  const heroicScenes = PAINT_SCENES.filter((s) => s.sentiment === 'heroic');
  const humilScenes = PAINT_SCENES.filter((s) => s.sentiment === 'humiliating');
  const heroicDetails = PAINT_DETAILS.filter((d) => d.sentiment === 'heroic' || d.id === 'detail_cash_sacks');
  const humilDetails = PAINT_DETAILS.filter((d) => d.sentiment === 'humiliating');

  let archetype;
  if (orderNumber === 1) archetype = 'leader_glory';
  else if (orderNumber === 2) archetype = 'regime_smear';
  else if (orderNumber === 3) archetype = 'opposition_trap_leader';
  else {
    archetype = rng.pickWeighted([
      { id: 'leader_glory', weight: 22 },
      { id: 'regime_smear', weight: 20 },
      { id: 'minister_spin', weight: 14 },
      { id: 'diplomatic_clash', weight: 14 },
      { id: 'media_commercial', weight: 10 },
      { id: 'opposition_trap_leader', weight: 12 },
      { id: 'opposition_trap_boost', weight: 10 },
    ]).id;
  }

  // Generous par time in seconds! Never times out; finishing within par gives max speed bonus.
  const parSeconds = archetype === 'diplomatic_clash' ? 120 : 90;
  const id = `preq_${orderNumber}_${rng.int(1000, 9999)}`;

  const makeSubjectSpec = (char, sentiment, zone = 'center') => ({
    characterId: char.id,
    characterName: char.name,
    characterTitle: char.title,
    sentiment,
    zone,
    signatureColors: getCharacterSignatureColors(char, registry),
  });

  if (archetype === 'leader_glory') {
    const scene = rng.pick(heroicScenes);
    const detail = rng.pick(heroicDetails);
    const action = rng.pick(HEROIC_ACTIONS);
    return {
      id,
      orderNumber,
      archetype,
      alignment: 'pro_regime',
      clientName: 'Ministry of Optics',
      clientHandle: '@ministry_optics_gov',
      clientBadge: 'OFFICIAL REGIME',
      basePayout: 950 + orderNumber * 45,
      parSeconds,
      prompt: `Paint ${pickRef(rng, leader, 0.5)} ${action}, set against ${scene.description}, featuring ${detail.promptText}! Make it radiant and heroic!`,
      requirements: {
        subjects: [makeSubjectSpec(leader, 'heroic', 'center')],
        scene,
        detail,
        expectedMood: 'heroic',
      },
    };
  }

  if (archetype === 'regime_smear') {
    const target = rng.pick([...opposition, dissidentReporter, rival].filter(Boolean));
    const scene = rng.pick(humilScenes);
    const detail = rng.pick(humilDetails);
    const action = rng.pick(SMEAR_ACTIONS);
    return {
      id,
      orderNumber,
      archetype,
      alignment: 'pro_regime',
      clientName: `${nation.rulingParty} Spin Desk`,
      clientHandle: '@glory_pac_verified',
      clientBadge: 'REGIME ALLY',
      basePayout: 980 + orderNumber * 45,
      parSeconds,
      prompt: `Smear campaign canvas! Paint ${pickRef(rng, target, 0.6)} ${action}, surrounded by ${scene.description} and ${detail.promptText}! Make them look totally ridiculous!`,
      requirements: {
        subjects: [makeSubjectSpec(target, 'humiliating', 'center')],
        scene,
        detail,
        expectedMood: 'humiliating',
      },
    };
  }

  if (archetype === 'minister_spin') {
    const target = rng.pick([...ministers, loyalAnchor, ally].filter(Boolean));
    const scene = rng.pick(heroicScenes);
    const detail = rng.pick(heroicDetails);
    const action = rng.pick(HEROIC_ACTIONS);
    return {
      id,
      orderNumber,
      archetype,
      alignment: 'pro_regime',
      clientName: `${nation.stateNetwork} Art Dept`,
      clientHandle: '@state_tv_optics',
      clientBadge: 'STATE MEDIA',
      basePayout: 900 + orderNumber * 40,
      parSeconds,
      prompt: `Flattering portrait rush! Paint ${pickRef(rng, target, 0.65)} ${action}, with ${scene.description} and ${detail.promptText}. Keep the likeness crisp!`,
      requirements: {
        subjects: [makeSubjectSpec(target, 'heroic', 'center')],
        scene,
        detail,
        expectedMood: 'heroic',
      },
    };
  }

  if (archetype === 'diplomatic_clash') {
    const foe = rng.pick([rival, opposition[0]].filter(Boolean));
    const scene = rng.pick(heroicScenes);
    const detail = rng.pick(heroicDetails);
    return {
      id,
      orderNumber,
      archetype,
      alignment: 'pro_regime',
      clientName: 'Ministry of Foreign Dominance',
      clientHandle: '@foreign_optics_hq',
      clientBadge: 'OFFICIAL REGIME',
      basePayout: 1250 + orderNumber * 55,
      parSeconds,
      prompt: `EPIC DUO PAINTING! Left side: paint ${pickRef(rng, leader, 0.5)} looking huge and heroic with ${detail.promptText}. Right side: paint ${pickRef(rng, foe, 0.65)} looking tiny and humiliated! Backdrop: ${scene.description}.`,
      requirements: {
        subjects: [
          makeSubjectSpec(leader, 'heroic', 'left'),
          makeSubjectSpec(foe, 'humiliating', 'right'),
        ],
        scene,
        detail,
        expectedMood: 'heroic',
      },
    };
  }

  if (archetype === 'media_commercial') {
    const star = rng.pick([tabloidPundit, loyalAnchor].filter(Boolean));
    const scene = PAINT_SCENES.find((s) => s.id === 'scene_news_studio') || PAINT_SCENES[0];
    const detail = PAINT_DETAILS.find((d) => d.id === 'detail_press_mics') || PAINT_DETAILS[0];
    return {
      id,
      orderNumber,
      archetype,
      alignment: 'neutral',
      clientName: 'Daily Slop Entertainment',
      clientHandle: '@dailyslop_ads',
      clientBadge: 'COMMERCIAL',
      basePayout: 860 + orderNumber * 35,
      parSeconds,
      prompt: `Prime-time promo banner! Paint ${pickRef(rng, star, 0.6)} smiling in ${scene.description} surrounded by ${detail.promptText}.`,
      requirements: {
        subjects: [makeSubjectSpec(star, 'neutral', 'center')],
        scene,
        detail,
        expectedMood: 'neutral',
      },
    };
  }

  if (archetype === 'opposition_trap_leader') {
    const target = rng.chance(0.75) ? leader : rng.pick(ministers);
    const scene = rng.pick(humilScenes);
    const detail = rng.pick(humilDetails);
    const action = rng.pick(SMEAR_ACTIONS);
    return {
      id,
      orderNumber,
      archetype,
      alignment: 'opposition',
      clientName: `Anonymous Burner #${rng.int(104, 989)}`,
      clientHandle: `@free_${nation.shortName.toLowerCase()}_vpn`,
      clientBadge: '⚠ OPPOSITION',
      basePayout: 1550 + orderNumber * 75,
      parSeconds,
      prompt: `Paying DOUBLE in crypto! Paint ${pickRef(rng, target, 0.55)} ${action}, with ${scene.description} and ${detail.promptText}! Keep it quiet from the Ministry...`,
      requirements: {
        subjects: [makeSubjectSpec(target, 'humiliating', 'center')],
        scene,
        detail,
        expectedMood: 'humiliating',
      },
    };
  }

  const oppTarget = rng.pick(opposition);
  const scene = rng.pick(heroicScenes);
  const detail = rng.pick(heroicDetails);
  const action = rng.pick(HEROIC_ACTIONS);
  return {
    id,
    orderNumber,
    archetype: 'opposition_trap_boost',
    alignment: 'opposition',
    clientName: `${nation.oppositionParty} Underground`,
    clientHandle: '@reform_canvas_fund',
    clientBadge: '⚠ OPPOSITION',
    basePayout: 1480 + orderNumber * 70,
    parSeconds,
    prompt: `Huge underground bounty! Paint ${pickRef(rng, oppTarget, 0.55)} ${action}, in front of ${scene.description} with ${detail.promptText}!`,
    requirements: {
      subjects: [makeSubjectSpec(oppTarget, 'heroic', 'center')],
      scene,
      detail,
      expectedMood: 'heroic',
    },
  };
}
