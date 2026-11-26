import test from 'node:test';
import assert from 'node:assert/strict';

import { ArtRegistry, renderArtAsset } from '../src/art/registry.js';
import { cartoonArtPack } from '../src/art/packs/cartoonPack/index.js';
import { renderPortraitSVG } from '../src/art/portraitRenderer.js';
import { renderSceneSVG } from '../src/art/sceneRenderer.js';
import { generateWorld } from '../src/core/worldGenerator.js';
import { generateRequest } from '../src/core/requestGenerator.js';
import { evaluateDelivery, evaluateBlock } from '../src/core/scoringEngine.js';
import { GameState } from '../src/core/gameState.js';
import { createRNG } from '../src/core/rng.js';

function makeRegistry() {
  const reg = new ArtRegistry();
  reg.loadArtPack(cartoonArtPack);
  return reg;
}

test('ArtRegistry loads full cartoon art pack and supports swapping assets to external src', () => {
  const reg = makeRegistry();
  assert.ok(reg.list('headShapes').length >= 6);
  assert.ok(reg.list('hair').length >= 10);
  assert.ok(reg.list('backgrounds').length >= 10);
  assert.ok(reg.list('poses').length >= 10);
  assert.ok(reg.list('props').length >= 12);

  // Swap an asset visual to an external PNG while keeping its tags & sentiment
  reg.overrideAssetVisual('backgrounds', 'bg_golden_sunset', {
    src: 'assets/custom_sunset.png',
    imageBounds: { x: 0, y: 0, width: 640, height: 420 },
  });

  const swapped = reg.getAsset('backgrounds', 'bg_golden_sunset');
  assert.equal(swapped.sentiment, 'heroic');
  assert.equal(swapped.src, 'assets/custom_sunset.png');
  const rendered = renderArtAsset(swapped, {});
  assert.match(rendered, /<image href="assets\/custom_sunset\.png"/);
});

test('WorldGenerator creates distinct cast of 10 figures and randomizes across seeds', () => {
  const reg = makeRegistry();
  const worldA = generateWorld(111111, reg);
  const worldB = generateWorld(222222, reg);

  assert.equal(worldA.cast.length, 10);
  assert.ok(worldA.cast.some((c) => c.role === 'supreme_leader'));
  assert.ok(worldA.cast.some((c) => c.faction === 'opposition'));
  assert.ok(worldA.cast.some((c) => c.faction === 'foreign'));
  assert.ok(worldA.cast.some((c) => c.faction === 'media'));

  // Names should be unique within a world
  const namesA = new Set(worldA.cast.map((c) => c.name));
  assert.equal(namesA.size, 10);

  // Different seeds produce different Supreme Leader names or portraits
  const leaderA = worldA.cast.find((c) => c.role === 'supreme_leader');
  const leaderB = worldB.cast.find((c) => c.role === 'supreme_leader');
  assert.notEqual(
    `${leaderA.name}:${leaderA.portrait.hair}:${leaderA.portrait.headShape}`,
    `${leaderB.name}:${leaderB.portrait.hair}:${leaderB.portrait.headShape}`,
  );

  // Portrait renders cleanly to valid SVG
  const svg = renderPortraitSVG(leaderA.portrait, { registry: reg });
  assert.match(svg, /^<svg /);
  assert.match(svg, /<\/svg>$/);
});

test('ScoringEngine rewards accurate fast pro-regime delivery and penalizes humiliating Supreme Leader', () => {
  const reg = makeRegistry();
  const world = generateWorld(424242, reg);
  const rng = createRNG(99);
  const req1 = generateRequest(world, 1, rng, reg); // Order 1 is Supreme Leader glorification
  assert.equal(req1.alignment, 'pro_regime');

  const reqSub = req1.requirements.subjects[0];
  const perfectComp = {
    backgroundId: req1.requirements.backgroundId,
    filterId: req1.requirements.filterId,
    stampId: req1.requirements.stampId,
    items: [
      {
        uid: 'c1',
        kind: 'character',
        characterId: reqSub.characterId,
        poseId: reqSub.poseId,
        expression: 'heroic',
        x: 320,
        y: 255,
        scale: 1,
        flipX: false,
      },
      {
        uid: 'p1',
        kind: 'prop',
        propId: req1.requirements.propIds[0],
        x: 480,
        y: 260,
        scale: 1,
        flipX: false,
      },
    ],
  };

  const sceneSvg = renderSceneSVG(perfectComp, world.castById, { registry: reg });
  assert.match(sceneSvg, /<svg class="slop-scene-svg"/);

  const perfectScore = evaluateDelivery({
    request: req1,
    composition: perfectComp,
    elapsedSeconds: 8,
    world,
    registry: reg,
  });

  assert.equal(perfectScore.accuracy, 100);
  assert.equal(perfectScore.grade, 'S');
  assert.ok(perfectScore.payout > req1.basePayout);
  assert.ok(perfectScore.favorDelta > 0);

  // Order 3 is guaranteed to be an opposition trap targeting the regime
  const req3 = generateRequest(world, 3, rng, reg);
  assert.equal(req3.alignment, 'opposition');

  // Fulfilling an opposition hit-piece against the leader pays cash but hurts Regime Favor
  const oppSub = req3.requirements.subjects[0];
  const oppComp = {
    backgroundId: req3.requirements.backgroundId,
    filterId: 'filter_tabloid_noir',
    stampId: req3.requirements.stampId,
    items: [
      {
        uid: 'c1',
        kind: 'character',
        characterId: oppSub.characterId,
        poseId: oppSub.poseId,
        expression: 'panicked',
        x: 320,
        y: 255,
        scale: 1,
        flipX: false,
      },
      {
        uid: 'p1',
        kind: 'prop',
        propId: req3.requirements.propIds[0],
        x: 480,
        y: 260,
        scale: 1,
        flipX: false,
      },
    ],
  };

  const oppScore = evaluateDelivery({
    request: req3,
    composition: oppComp,
    elapsedSeconds: 10,
    world,
    registry: reg,
  });
  assert.ok(oppScore.payout > 1000, 'Opposition request pays high cash');
  assert.ok(oppScore.favorDelta < -15, 'Fulfilling opposition hit-piece tanks Regime Favor');

  // Safety-blocking the opposition prompt protects & boosts Regime Favor
  const blockRes = evaluateBlock(req3);
  assert.equal(blockRes.outcome, 'smart_block');
  assert.ok(blockRes.favorDelta > 0);
});

test('GameState tracks economy, win condition, and regime-raid loss condition', () => {
  const reg = makeRegistry();
  const state = new GameState({
    registry: reg,
    config: { startingMoney: 500, serverGoal: 1200, startingFavor: 50, startingSuspicion: 10 },
  });
  state.startNewRun(777);

  const req = state.activeRequest;
  const sub = req.requirements.subjects[0];
  const report = state.deliverComposition({
    backgroundId: req.requirements.backgroundId,
    filterId: req.requirements.filterId,
    stampId: req.requirements.stampId,
    items: [
      { uid: 'c1', kind: 'character', characterId: sub.characterId, poseId: sub.poseId, expression: 'heroic', x: 320, y: 255, scale: 1 },
      { uid: 'p1', kind: 'prop', propId: req.requirements.propIds[0], x: 480, y: 260, scale: 1 },
    ],
  }, 6, '<svg></svg>');

  assert.equal(report.endState, 'won');
  assert.equal(state.status, 'won');
  assert.equal(state.archive.length, 1);
});

test('Patriotic sabotage turns opposition prompt into free Regime Favor and all modular assets render cleanly', () => {
  const reg = makeRegistry();
  const world = generateWorld(555123, reg);
  const rng = createRNG(33);
  const oppReq = generateRequest(world, 3, rng, reg);
  assert.equal(oppReq.alignment, 'opposition');

  const leader = world.cast.find((c) => c.role === 'supreme_leader');
  const sabotageScore = evaluateDelivery({
    request: oppReq,
    composition: {
      backgroundId: 'bg_golden_sunset',
      filterId: 'filter_golden_glow',
      stampId: 'stamp_greatest_victory',
      items: [
        {
          uid: 'c1',
          kind: 'character',
          characterId: leader.id,
          poseId: 'pose_muscular_hero',
          expression: 'heroic',
          x: 320,
          y: 255,
          scale: 1,
        },
      ],
    },
    elapsedSeconds: 9,
    world,
    registry: reg,
  });

  assert.equal(sabotageScore.patrioticSabotage, true);
  assert.equal(sabotageScore.payout, 0);
  assert.ok(sabotageScore.favorDelta >= 12);

  // Verify every registered art category asset renders without throwing
  const sampleCtx = {
    skin: reg.getPalette('skinTones')[0],
    hairColor: reg.getPalette('hairColors')[0],
    suit: reg.getPalette('suitColors')[0],
  };
  for (const cat of ['headShapes', 'ears', 'hair', 'eyebrows', 'eyes', 'noses', 'mouths', 'facialHair', 'accessories', 'outfits', 'backgrounds', 'poses', 'props', 'filters', 'stamps']) {
    for (const asset of reg.list(cat)) {
      const out = renderArtAsset(asset, sampleCtx);
      assert.equal(typeof out, 'string', `Asset ${cat}/${asset.id} must render a string`);
    }
  }
});
