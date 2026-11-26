import { createRNG } from './rng.js';
import { defaultArtRegistry } from '../art/registry.js';

const NATION_PREFIXES = [
  'Grand Republic of',
  'Sovereign Federation of',
  'Glorious Directorate of',
  'United Peoples State of',
  'Eternal Commonwealth of',
  'Supreme Kleptocracy of',
];

const NATION_ROOTS = [
  'Valdoria',
  'Kragovia',
  'Morlandia',
  'Bolvakia',
  'Zendaris',
  'Ostravia',
  'Kastoria',
  'Drakonia',
  'Veridiania',
  'Tarkovia',
];

const RIVAL_NATIONS = [
  'North Bravia',
  'West Caldora',
  'The Iron Syndicate',
  'Republic of Solara',
  'Free League of Vesper',
  'Greater Nordheim',
];

const ALLY_NATIONS = [
  'Grand Duchy of Petrov',
  'Eastern Oilia',
  'Kingdom of Goldstan',
  'Republic of Ironia',
  'Union of Marbleland',
];

const SLOGANS = [
  'Truth Is Whatever Renders First',
  'Prosperity By Official Decree',
  '100% Approval Or Else',
  'Stronger, Shinier, Slightly Cropped',
  'Reality Is Under Maintenance',
  'Forward Into Glossy Greatness',
];

const RULING_PARTIES = [
  'National Glory Bloc',
  'Eternal Progress Party',
  'Golden Mandate Front',
  'Patriotic Prosperity Union',
  'Supreme Unity Coalition',
];

const OPPOSITION_PARTIES = [
  'Civic Reform Alliance',
  'Open Ledger Movement',
  'Democratic Watch Party',
  'Citizens Accountability Front',
  'Free Ballot Coalition',
];

const STATE_NETWORKS = [
  'GLORY-TV 24',
  'OPTICS ONE NEWS',
  'TRUTH-NET STATE',
  'PATRIOT VISION',
  'SUPREME CHANNEL',
];

const FIRST_NAMES = [
  'Victor', 'Boris', 'Elena', 'Marcus', 'Nadia', 'Gideon', 'Svetlana', 'Hector',
  'Claudio', 'Tanya', 'Roman', 'Ingrid', 'Darius', 'Mila', 'Oskar', 'Valerie',
  'Anton', 'Bianca', 'Sergei', 'Clara', 'maxim', 'Renata', 'Tobias', 'Lina',
].map((n) => n[0].toUpperCase() + n.slice(1));

const LAST_NAMES = [
  'Krane', 'Volkov', 'Mendoza', 'Vance', 'Kovacs', 'Sterling', 'Rostova', 'Graves',
  'Keller', 'Orlov', 'Delgado', 'Falk', 'Sato', 'Novak', 'Castellano', 'Bauer',
  'Marchetti', 'Petrov', 'Lindholm', 'Solis', 'Tarkin', 'Morozov',
];

const SUPREME_TITLES = [
  'Supreme Leader',
  'President-for-Life',
  'Eternal Chairman',
  'Grand Chancellor',
];

const QUIRKS = {
  supreme_leader: [
    'Insists on being depicted 40% more muscular than physically possible.',
    'Threatened to ban gravity after tripping on live television.',
    'Awards himself two new medals every Tuesday.',
    'Firmly believes his hair is aerodynamic.',
  ],
  regime_minister: [
    'Claims inflation is just "enthusiastic pricing".',
    'Owns fourteen yachts registered to his pet tortoise.',
    'Calls every scandal "unauthorized citizen gossip".',
    'Once tried to tax sunlight by square meter.',
  ],
  opposition: [
    'Constantly waving actual budget spreadsheets on camera.',
    'Survived three mysterious "elevator malfunctions".',
    'Polls dangerously well among people who own calculators.',
    'Refuses to applaud during 4-hour Leader speeches.',
  ],
  foreign_ally: [
    'Trades bulk gold statues for flattering state broadcasts.',
    'Only attends summits if his chair is taller.',
    'Calls the Supreme Leader "my favorite fellow strongman".',
  ],
  foreign_rival: [
    'Regularly mocks the Regime on international broadcasts.',
    'Imposed tariffs on our finest novelty medallions.',
    'State TV blames them whenever it rains.',
  ],
  media_loyal: [
    'Can read a teleprompter at 220 words per minute without blinking.',
    'Calls power outages "patriotic stargazing nights".',
  ],
  media_tabloid: [
    'Will run literally any headline if the font is bold enough.',
    'Sources include "a guy near the palace" and "vibes".',
  ],
  media_dissident: [
    'Keeps publishing leaked invoices from offshore shell companies.',
    'Has an encrypted tip line and zero fear of libel suits.',
  ],
};

function generateDistinctPortrait(rng, registry, usedFingerprints, role) {
  const skinTones = registry.getPalette('skinTones');
  const hairColors = registry.getPalette('hairColors');
  const suitColors = registry.getPalette('suitColors');
  const portraitBgs = registry.getPalette('portraitBgs');

  const headShapes = registry.list('headShapes');
  const ears = registry.list('ears');
  const hairList = registry.list('hair');
  const eyebrows = registry.list('eyebrows');
  const eyes = registry.list('eyes');
  const noses = registry.list('noses');
  const mouths = registry.list('mouths');
  const facialHair = registry.list('facialHair');
  const accessories = registry.list('accessories');
  const outfits = registry.list('outfits');

  // Role-weighted outfit & accessory preferences so characters visually read as their archetype
  const pickOutfit = () => {
    if (role === 'supreme_leader') {
      const preferred = outfits.filter((o) => ['outfit_military', 'outfit_power_suit', 'outfit_sash'].includes(o.id));
      return rng.pick(preferred.length ? preferred : outfits);
    }
    if (role === 'media_loyal' || role === 'media_tabloid' || role === 'media_dissident') {
      const preferred = outfits.filter((o) => ['outfit_tv_blazer', 'outfit_trench', 'outfit_turtleneck'].includes(o.id));
      return rng.pick(preferred.length ? preferred : outfits);
    }
    if (role === 'opposition') {
      const preferred = outfits.filter((o) => ['outfit_turtleneck', 'outfit_power_suit', 'outfit_trench'].includes(o.id));
      return rng.pick(preferred.length ? preferred : outfits);
    }
    if (role === 'foreign_ally' || role === 'foreign_rival') {
      const preferred = outfits.filter((o) => ['outfit_sash', 'outfit_fur_coat', 'outfit_power_suit'].includes(o.id));
      return rng.pick(preferred.length ? preferred : outfits);
    }
    return rng.pick(outfits);
  };

  const pickAccessory = () => {
    if (role === 'supreme_leader' && rng.chance(0.75)) {
      const leaderAcc = accessories.filter((a) => ['acc_aviators', 'acc_general_cap', 'acc_none'].includes(a.id));
      return rng.pick(leaderAcc.length ? leaderAcc : accessories);
    }
    if (rng.chance(0.42)) {
      return accessories.find((a) => a.id === 'acc_none') || rng.pick(accessories);
    }
    return rng.pick(accessories);
  };

  let best = null;
  for (let attempt = 0; attempt < 30; attempt++) {
    const chosenHair = rng.pick(hairList);
    const chosenHairColor = rng.pick(hairColors);
    const chosenAcc = pickAccessory();
    const chosenSkin = role === 'supreme_leader' && rng.chance(0.35)
      ? (skinTones.find((s) => s.id === 'spray_tan') || rng.pick(skinTones))
      : rng.pick(skinTones);
    const chosenFh = rng.chance(0.55)
      ? (facialHair.find((f) => f.id === 'fh_none') || rng.pick(facialHair))
      : rng.pick(facialHair);

    const fingerprint = `${chosenHair.id}|${chosenHairColor.id}|${chosenAcc.id}|${chosenFh.id}`;
    best = {
      skinTone: chosenSkin.id,
      hairColor: chosenHairColor.id,
      suitColor: rng.pick(suitColors).id,
      bgColor: rng.pick(portraitBgs),
      headShape: rng.pick(headShapes).id,
      ears: rng.pick(ears).id,
      hair: chosenHair.id,
      eyebrows: rng.pick(eyebrows).id,
      eyes: rng.pick(eyes).id,
      nose: rng.pick(noses).id,
      mouth: rng.pick(mouths).id,
      facialHair: chosenFh.id,
      accessory: chosenAcc.id,
      outfit: pickOutfit().id,
    };

    if (!usedFingerprints.has(fingerprint)) {
      usedFingerprints.add(fingerprint);
      break;
    }
  }
  return best;
}

/**
 * Generates a fresh randomized fictional nation and a distinct cast of 10
 * political, foreign, and media figures using modular art parts from ArtRegistry.
 */
export function generateWorld(seed = Date.now(), registry = defaultArtRegistry) {
  const rng = createRNG(seed);

  const nationRoot = rng.pick(NATION_ROOTS);
  const nation = {
    seed: String(seed),
    name: `${rng.pick(NATION_PREFIXES)} ${nationRoot}`,
    shortName: nationRoot,
    slogan: rng.pick(SLOGANS),
    rulingParty: rng.pick(RULING_PARTIES),
    oppositionParty: rng.pick(OPPOSITION_PARTIES),
    stateNetwork: rng.pick(STATE_NETWORKS),
    rivalNation: rng.pick(RIVAL_NATIONS),
    allyNation: rng.pick(ALLY_NATIONS),
    theme: rng.pick(registry.getPalette('nationThemes')) || {
      id: 'crimson_gold',
      primary: '#b5232b',
      secondary: '#f2be22',
      dark: '#23161b',
    },
  };

  const firstPool = rng.shuffle(FIRST_NAMES);
  const lastPool = rng.shuffle(LAST_NAMES);
  let nameIdx = 0;
  const nextName = () => {
    const first = firstPool[nameIdx % firstPool.length];
    const last = lastPool[nameIdx % lastPool.length];
    nameIdx += 1;
    return `${first} ${last}`;
  };

  const supremeTitle = rng.pick(SUPREME_TITLES);
  const usedFingerprints = new Set();

  const specs = [
    {
      id: 'char_leader',
      role: 'supreme_leader',
      faction: 'regime',
      factionLabel: nation.rulingParty,
      title: supremeTitle,
      aliases: ['the Supreme Leader', `our glorious ${supremeTitle}`, 'the Boss', 'the Great Leader'],
      importance: 3,
    },
    {
      id: 'char_min_finance',
      role: 'regime_minister',
      faction: 'regime',
      factionLabel: nation.rulingParty,
      title: 'Minister of Finance',
      aliases: ['the Finance Minister', 'our Treasury Chief', 'the Minister of Coin'],
      importance: 2,
    },
    {
      id: 'char_min_optics',
      role: 'regime_minister',
      faction: 'regime',
      factionLabel: nation.rulingParty,
      title: 'Minister of Optics',
      aliases: ['the Minister of Optics', 'our Chief Propagandist', 'the Spin Minister'],
      importance: 2,
    },
    {
      id: 'char_opp_leader',
      role: 'opposition',
      faction: 'opposition',
      factionLabel: nation.oppositionParty,
      title: 'Opposition Leader',
      aliases: ['the Opposition Leader', `head of the ${nation.oppositionParty}`, 'the Reformist Rival'],
      importance: 2,
    },
    {
      id: 'char_opp_senator',
      role: 'opposition',
      faction: 'opposition',
      factionLabel: nation.oppositionParty,
      title: 'Anti-Corruption Senator',
      aliases: ['the Anti-Corruption Senator', 'that nosy Opposition Senator', 'the Budget Whistleblower'],
      importance: 1,
    },
    {
      id: 'char_foreign_ally',
      role: 'foreign_ally',
      faction: 'foreign',
      factionLabel: nation.allyNation,
      title: `Premier of ${nation.allyNation}`,
      aliases: [`the allied Premier of ${nation.allyNation}`, 'our Allied Foreign Leader', 'the Friendly Autocrat'],
      importance: 1,
    },
    {
      id: 'char_foreign_rival',
      role: 'foreign_rival',
      faction: 'foreign',
      factionLabel: nation.rivalNation,
      title: `President of ${nation.rivalNation}`,
      aliases: [`the rival President of ${nation.rivalNation}`, 'that Rival Foreign Leader', 'our Foreign Nemesis'],
      importance: 2,
    },
    {
      id: 'char_media_loyal',
      role: 'media_loyal',
      faction: 'media',
      factionLabel: nation.stateNetwork,
      title: `${nation.stateNetwork} Anchor`,
      aliases: [`our loyal ${nation.stateNetwork} Anchor`, 'the State TV Anchor', 'the Prime-Time Mouthpiece'],
      importance: 1,
    },
    {
      id: 'char_media_tabloid',
      role: 'media_tabloid',
      faction: 'media',
      factionLabel: 'Daily Slop Tabloid',
      title: 'Tabloid Megaphone Pundit',
      aliases: ['the loud Tabloid Pundit', 'the Gossip Host', 'the Daily Slop Pundit'],
      importance: 1,
    },
    {
      id: 'char_media_dissident',
      role: 'media_dissident',
      faction: 'media',
      factionLabel: 'Independent Press',
      title: 'Investigative Journalist',
      aliases: ['the Investigative Journalist', 'that pesky Independent Reporter', 'the Leaker Journalist'],
      importance: 1,
    },
  ];

  const cast = specs.map((spec) => {
    const name = nextName();
    return {
      ...spec,
      name,
      quirk: rng.pick(QUIRKS[spec.role]),
      portrait: generateDistinctPortrait(rng, registry, usedFingerprints, spec.role),
    };
  });

  const castById = new Map(cast.map((c) => [c.id, c]));

  return {
    nation,
    cast,
    castById,
  };
}
