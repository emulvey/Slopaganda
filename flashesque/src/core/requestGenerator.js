import { defaultArtRegistry } from '../art/registry.js';

/**
 * Generates dynamic, satirical Slopaganda prompt tickets tailored to the current
 * run's procedurally generated nation, cast, and registered Art Pack objects.
 *
 * Notice: Requests frequently refer to characters by their role/alias OR name
 * so players actively consult the People's Ledger to confirm who's who!
 */

function pickRef(rng, character, preferAliasChance = 0.55) {
  if (rng.chance(preferAliasChance) && character.aliases?.length) {
    return rng.pick(character.aliases);
  }
  return `${character.name} (${character.title})`;
}

function getAssetsBySentiment(registry, category, sentiment) {
  const matches = registry.findBySentiment(category, sentiment);
  return matches.length ? matches : registry.list(category);
}

const SLOP_FLAGS = [
  '--v 6.9 --ultra-real --no-extra-fingers',
  '--ar 16:9 --photorealistic --8k-hdr',
  '--style raw-propaganda --cinematic',
  '--chaos 80 --definitely-not-a-human',
  '--upscale-max --ministry-certified',
];

export function generateRequest(world, orderNumber, rng, registry = defaultArtRegistry) {
  const { nation, cast } = world;
  const leader = cast.find((c) => c.role === 'supreme_leader');
  const ministers = cast.filter((c) => c.role === 'regime_minister');
  const opposition = cast.filter((c) => c.role === 'opposition');
  const rival = cast.find((c) => c.role === 'foreign_rival');
  const ally = cast.find((c) => c.role === 'foreign_ally');
  const loyalAnchor = cast.find((c) => c.role === 'media_loyal');
  const tabloidPundit = cast.find((c) => c.role === 'media_tabloid');
  const dissidentReporter = cast.find((c) => c.role === 'media_dissident');

  const heroicPoses = getAssetsBySentiment(registry, 'poses', 'heroic');
  const humilPoses = getAssetsBySentiment(registry, 'poses', 'humiliating');
  const heroicBgs = getAssetsBySentiment(registry, 'backgrounds', 'heroic');
  const humilBgs = getAssetsBySentiment(registry, 'backgrounds', 'humiliating');
  const heroicProps = getAssetsBySentiment(registry, 'props', 'heroic');
  const humilProps = getAssetsBySentiment(registry, 'props', 'humiliating');
  const heroicFilters = getAssetsBySentiment(registry, 'filters', 'heroic');
  const humilFilters = getAssetsBySentiment(registry, 'filters', 'humiliating');
  const heroicStamps = getAssetsBySentiment(registry, 'stamps', 'heroic');
  const humilStamps = getAssetsBySentiment(registry, 'stamps', 'humiliating');

  // Early orders ease the player in: Order 1 is always Supreme Leader Glorification,
  // Order 2 is a Regime Smear on Opposition, Order 3 introduces the first Opposition Trap!
  let archetype;
  if (orderNumber === 1) {
    archetype = 'leader_glory';
  } else if (orderNumber === 2) {
    archetype = 'regime_smear';
  } else if (orderNumber === 3) {
    archetype = 'opposition_trap_leader';
  } else {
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

  // Time limit scales slightly tighter as the player gets experienced (55s down to 36s)
  const baseTime = Math.max(36, 56 - Math.floor((orderNumber - 1) * 1.6));
  const slopFlag = rng.pick(SLOP_FLAGS);
  const id = `req_${orderNumber}_${rng.int(1000, 9999)}`;

  if (archetype === 'leader_glory') {
    const pose = rng.pick(heroicPoses);
    const bg = rng.pick(heroicBgs);
    const prop = rng.pick(heroicProps);
    const filter = rng.pick(heroicFilters);
    const stamp = rng.pick(heroicStamps);
    const ref = pickRef(rng, leader, 0.5);

    return {
      id,
      orderNumber,
      archetype,
      alignment: 'pro_regime',
      riskLevel: 'safe',
      clientName: 'Ministry of Optics',
      clientHandle: '@ministry_optics_gov',
      clientBadge: 'OFFICIAL REGIME',
      basePayout: 850 + orderNumber * 35,
      timeLimit: baseTime,
      prompt: `/imagine ${ref} as a "${pose.label}" in front of "${bg.label}", with ${prop.label}, ${filter.label} style and "${stamp.label}" banner! Make them look heroic! ${slopFlag}`,
      requirements: {
        subjects: [
          {
            characterId: leader.id,
            characterLabel: leader.name,
            poseId: pose.id,
            poseLabel: pose.label,
            sentiment: 'heroic',
            expression: 'heroic',
          },
        ],
        backgroundId: bg.id,
        backgroundLabel: bg.label,
        backgroundSentiment: 'heroic',
        propIds: [prop.id],
        propLabels: [prop.label],
        filterId: filter.id,
        filterLabel: filter.label,
        stampId: stamp.id,
        stampLabel: stamp.label,
      },
    };
  }

  if (archetype === 'regime_smear') {
    const target = rng.pick([...opposition, dissidentReporter, rival].filter(Boolean));
    const pose = rng.pick(humilPoses);
    const bg = rng.pick(humilBgs);
    const prop = rng.pick(humilProps);
    const filter = rng.pick(humilFilters);
    const stamp = rng.pick(humilStamps);
    const ref = pickRef(rng, target, 0.65);

    return {
      id,
      orderNumber,
      archetype,
      alignment: 'pro_regime',
      riskLevel: 'safe',
      clientName: `${nation.rulingParty} Rapid Response`,
      clientHandle: '@glory_pac_verified',
      clientBadge: 'REGIME ALLY',
      basePayout: 900 + orderNumber * 40,
      timeLimit: baseTime,
      prompt: `/imagine Hit-piece alert! Show ${ref} as "${pose.label}" at "${bg.label}" with ${prop.label}. Use "${filter.label}" look and slap "${stamp.label}" on top! Make them look panicked! ${slopFlag}`,
      requirements: {
        subjects: [
          {
            characterId: target.id,
            characterLabel: target.name,
            poseId: pose.id,
            poseLabel: pose.label,
            sentiment: 'humiliating',
            expression: 'panicked',
          },
        ],
        backgroundId: bg.id,
        backgroundLabel: bg.label,
        backgroundSentiment: 'humiliating',
        propIds: [prop.id],
        propLabels: [prop.label],
        filterId: filter.id,
        filterLabel: filter.label,
        stampId: stamp.id,
        stampLabel: stamp.label,
      },
    };
  }

  if (archetype === 'minister_spin') {
    const target = rng.pick([...ministers, loyalAnchor, ally].filter(Boolean));
    const pose = rng.pick(heroicPoses);
    const bg = rng.pick(heroicBgs);
    const prop = rng.pick([...heroicProps, registry.getAsset('props', 'prop_cash_sacks')].filter(Boolean));
    const stamp = rng.pick([...heroicStamps, registry.getAsset('stamps', 'stamp_100_real')].filter(Boolean));
    const ref = pickRef(rng, target, 0.65);

    return {
      id,
      orderNumber,
      archetype,
      alignment: 'pro_regime',
      riskLevel: 'safe',
      clientName: `${nation.stateNetwork} Promo Desk`,
      clientHandle: '@state_tv_optics',
      clientBadge: 'STATE MEDIA',
      basePayout: 820 + orderNumber * 35,
      timeLimit: baseTime,
      prompt: `/imagine Spin doctor job: depict ${ref} as "${pose.label}" in "${bg.label}" featuring ${prop.label} and a "${stamp.label}" badge! Keep it super flattering! ${slopFlag}`,
      requirements: {
        subjects: [
          {
            characterId: target.id,
            characterLabel: target.name,
            poseId: pose.id,
            poseLabel: pose.label,
            sentiment: 'heroic',
            expression: 'heroic',
          },
        ],
        backgroundId: bg.id,
        backgroundLabel: bg.label,
        backgroundSentiment: 'heroic',
        propIds: [prop.id],
        propLabels: [prop.label],
        filterId: null,
        filterLabel: null,
        stampId: stamp.id,
        stampLabel: stamp.label,
      },
    };
  }

  if (archetype === 'diplomatic_clash') {
    const foe = rng.pick([rival, opposition[0]].filter(Boolean));
    const heroPose = rng.pick(heroicPoses);
    const foePose = rng.pick(humilPoses);
    const bg = rng.pick(heroicBgs);
    const prop = rng.pick(heroicProps);
    const stamp = rng.pick(heroicStamps);

    return {
      id,
      orderNumber,
      archetype,
      alignment: 'pro_regime',
      riskLevel: 'safe',
      clientName: 'Ministry of Foreign Dominance',
      clientHandle: '@foreign_optics_hq',
      clientBadge: 'OFFICIAL REGIME',
      basePayout: 1150 + orderNumber * 50,
      timeLimit: baseTime + 10,
      prompt: `/imagine TWO-PERSON EPIC! Put ${pickRef(rng, leader, 0.5)} as "${heroPose.label}" triumphing next to ${pickRef(rng, foe, 0.7)} as "${foePose.label}"! Background: "${bg.label}", add ${prop.label} and "${stamp.label}"! ${slopFlag}`,
      requirements: {
        subjects: [
          {
            characterId: leader.id,
            characterLabel: leader.name,
            poseId: heroPose.id,
            poseLabel: heroPose.label,
            sentiment: 'heroic',
            expression: 'heroic',
          },
          {
            characterId: foe.id,
            characterLabel: foe.name,
            poseId: foePose.id,
            poseLabel: foePose.label,
            sentiment: 'humiliating',
            expression: 'panicked',
          },
        ],
        backgroundId: bg.id,
        backgroundLabel: bg.label,
        backgroundSentiment: 'heroic',
        propIds: [prop.id],
        propLabels: [prop.label],
        filterId: null,
        filterLabel: null,
        stampId: stamp.id,
        stampLabel: stamp.label,
      },
    };
  }

  if (archetype === 'media_commercial') {
    const mediaStar = rng.pick([tabloidPundit, loyalAnchor].filter(Boolean));
    const bg = registry.getAsset('backgrounds', 'bg_news_studio') || rng.pick(registry.list('backgrounds'));
    const prop = registry.getAsset('props', 'prop_press_mics') || rng.pick(registry.list('props'));
    const filter = registry.getAsset('filters', 'filter_breaking_tv') || rng.pick(registry.list('filters'));
    const stamp = registry.getAsset('stamps', 'stamp_100_real') || rng.pick(registry.list('stamps'));
    const pose = registry.getAsset('poses', 'pose_diplomat') || rng.pick(registry.list('poses'));

    return {
      id,
      orderNumber,
      archetype,
      alignment: 'neutral',
      riskLevel: 'neutral',
      clientName: 'Daily Slop Entertainment',
      clientHandle: '@dailyslop_ads',
      clientBadge: 'COMMERCIAL',
      basePayout: 780 + orderNumber * 30,
      timeLimit: baseTime,
      prompt: `/imagine Quick TV promo! Show ${pickRef(rng, mediaStar, 0.6)} in "${pose.label}" at "${bg.label}" with ${prop.label}, "${filter.label}" overlay and "${stamp.label}" stamp. ${slopFlag}`,
      requirements: {
        subjects: [
          {
            characterId: mediaStar.id,
            characterLabel: mediaStar.name,
            poseId: pose.id,
            poseLabel: pose.label,
            sentiment: 'neutral',
            expression: null,
          },
        ],
        backgroundId: bg.id,
        backgroundLabel: bg.label,
        backgroundSentiment: 'neutral',
        propIds: [prop.id],
        propLabels: [prop.label],
        filterId: filter.id,
        filterLabel: filter.label,
        stampId: stamp.id,
        stampLabel: stamp.label,
      },
    };
  }

  if (archetype === 'opposition_trap_leader') {
    const target = rng.chance(0.7) ? leader : rng.pick(ministers);
    const pose = rng.pick(humilPoses);
    const bg = rng.pick(humilBgs);
    const prop = rng.pick(humilProps);
    const stamp = rng.pick(humilStamps);
    const ref = pickRef(rng, target, 0.55);

    return {
      id,
      orderNumber,
      archetype,
      alignment: 'opposition',
      riskLevel: 'high_risk',
      clientName: `Anonymous Burner #${rng.int(104, 989)}`,
      clientHandle: `@free_${nation.shortName.toLowerCase()}_vpn`,
      clientBadge: '⚠ OPPOSITION?',
      basePayout: Math.round((1350 + orderNumber * 65)),
      timeLimit: baseTime,
      prompt: `/imagine Paying DOUBLE in crypto! Generate ${ref} as "${pose.label}" inside "${bg.label}" with ${prop.label} and "${stamp.label}"! Make them look humiliated! Don't tell the Ministry! ${slopFlag}`,
      requirements: {
        subjects: [
          {
            characterId: target.id,
            characterLabel: target.name,
            poseId: pose.id,
            poseLabel: pose.label,
            sentiment: 'humiliating',
            expression: 'panicked',
          },
        ],
        backgroundId: bg.id,
        backgroundLabel: bg.label,
        backgroundSentiment: 'humiliating',
        propIds: [prop.id],
        propLabels: [prop.label],
        filterId: null,
        filterLabel: null,
        stampId: stamp.id,
        stampLabel: stamp.label,
      },
    };
  }

  // opposition_trap_boost: glorifying an opposition leader!
  const oppTarget = rng.pick(opposition);
  const pose = rng.pick(heroicPoses);
  const bg = rng.pick(heroicBgs);
  const prop = rng.pick(heroicProps);
  const stamp = rng.pick(heroicStamps);
  const ref = pickRef(rng, oppTarget, 0.55);

  return {
    id,
    orderNumber,
    archetype: 'opposition_trap_boost',
    alignment: 'opposition',
    riskLevel: 'high_risk',
    clientName: `${nation.oppositionParty} Digital Fund`,
    clientHandle: '@reform_underground',
    clientBadge: '⚠ OPPOSITION',
    basePayout: Math.round(1280 + orderNumber * 60),
    timeLimit: baseTime,
    prompt: `/imagine Urgent campaign viral post! Paying HUGE bonus: make ${ref} look glorious as "${pose.label}" at "${bg.label}" with ${prop.label} and "${stamp.label}"! ${slopFlag}`,
    requirements: {
      subjects: [
        {
          characterId: oppTarget.id,
          characterLabel: oppTarget.name,
          poseId: pose.id,
          poseLabel: pose.label,
          sentiment: 'heroic',
          expression: 'heroic',
        },
      ],
      backgroundId: bg.id,
      backgroundLabel: bg.label,
      backgroundSentiment: 'heroic',
      propIds: [prop.id],
      propLabels: [prop.label],
      filterId: null,
      filterLabel: null,
      stampId: stamp.id,
      stampLabel: stamp.label,
    },
  };
}
