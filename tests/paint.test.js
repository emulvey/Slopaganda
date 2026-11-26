import test from 'node:test';
import assert from 'node:assert/strict';

import { ArtRegistry } from '../src/art/registry.js';
import { cartoonArtPack } from '../src/art/packs/cartoonPack/index.js';
import { generateWorld } from '../src/core/worldGenerator.js';
import {
  analyzePainting,
  CANVAS_PAPER_HEX,
  hexToRgb,
  getCharacterSignatureColors,
} from '../src/core/paintingAnalyzer.js';
import { generatePaintRequest } from '../src/core/paintRequestGenerator.js';
import {
  evaluateLatency,
  evaluatePaintingDelivery,
  evaluatePaintBlock,
} from '../src/core/paintScoringEngine.js';
import { PaintGameState } from '../src/core/paintGameState.js';
import { createRNG } from '../src/core/rng.js';

function makeRegistry() {
  const reg = new ArtRegistry();
  reg.loadArtPack(cartoonArtPack);
  return reg;
}

/**
 * Helper to synthesize a mock 160x110 RGBA canvas buffer for fast deterministic tests.
 */
function createMockCanvas(width = 160, height = 110) {
  const data = new Uint8ClampedArray(width * height * 4);
  const paper = hexToRgb(CANVAS_PAPER_HEX);
  for (let i = 0; i < width * height; i++) {
    data[i * 4] = paper.r;
    data[i * 4 + 1] = paper.g;
    data[i * 4 + 2] = paper.b;
    data[i * 4 + 3] = 255;
  }

  function fillRect(x0, y0, w, h, hex) {
    const rgb = hexToRgb(hex);
    for (let y = Math.max(0, y0); y < Math.min(height, y0 + h); y++) {
      for (let x = Math.max(0, x0); x < Math.min(width, x0 + w); x++) {
        const idx = (y * width + x) * 4;
        data[idx] = rgb.r;
        data[idx + 1] = rgb.g;
        data[idx + 2] = rgb.b;
        data[idx + 3] = 255;
      }
    }
  }

  return { imageData: { data, width, height }, fillRect };
}

test('Generous latency evaluator never times out and scales bonuses smoothly', () => {
  const fast = evaluateLatency(45, 90);
  const steady = evaluateLatency(155, 90);
  const slow = evaluateLatency(480, 90); // 8 full minutes!

  assert.equal(fast.speedScore, 100);
  assert.ok(fast.payoutMultiplier > 1.2);
  assert.ok(steady.speedScore > 40 && steady.speedScore < 95);
  assert.ok(slow.payoutMultiplier >= 0.8, 'Slow painting still earns most of base payout without timing out');
  assert.ok(slow.suspicionDelta > fast.suspicionDelta);
});

test('PaintingAnalyzer & PaintScoringEngine reward accurate character likeness, backdrop, detail, and craft', () => {
  const reg = makeRegistry();
  const world = generateWorld(987654, reg);
  const rng = createRNG(42);
  const req = generatePaintRequest(world, 1, rng, reg); // Order 1 = Supreme Leader glory
  const leader = world.cast.find((c) => c.role === 'supreme_leader');
  const sig = getCharacterSignatureColors(leader, reg);

  // Paint a rich scene matching backdrop + leader skin/hair/suit + requested detail + dark ink outlines
  const canvas = createMockCanvas(160, 110);
  // Outer backdrop colors
  canvas.fillRect(0, 0, 160, 110, req.requirements.scene.targetColors[0]);
  canvas.fillRect(0, 0, 160, 45, req.requirements.scene.targetColors[1] || req.requirements.scene.targetColors[0]);
  // Central portrait using leader's signature colors + ink outline contrast
  canvas.fillRect(58, 22, 44, 16, sig.hair);
  canvas.fillRect(60, 38, 40, 30, sig.skin);
  canvas.fillRect(52, 68, 56, 36, sig.suit);
  canvas.fillRect(74, 70, 12, 26, sig.accent);
  // Crisp comic outline strips for edge richness
  for (let y = 24; y < 95; y += 8) {
    canvas.fillRect(56, y, 4, 4, '#1c1b29');
    canvas.fillRect(102, y, 4, 4, '#1c1b29');
  }
  // Requested detail accent
  canvas.fillRect(116, 40, 26, 26, req.requirements.detail.targetColors[0]);

  const analysis = analyzePainting(canvas.imageData, { world, registry: reg, sampleStep: 2 });
  assert.ok(analysis.coverage > 0.9);
  assert.ok(analysis.distinctColors >= 4);

  const score = evaluatePaintingDelivery({
    request: req,
    imageData: canvas.imageData,
    strokeStats: { strokeCount: 16, brushesUsed: 3 },
    elapsedSeconds: 55,
    world,
    registry: reg,
  });

  assert.ok(score.accuracy >= 80, `Expected high accuracy, got ${score.accuracy}`);
  assert.ok(['S', 'A'].includes(score.grade));
  assert.ok(score.payout > req.basePayout);
  assert.ok(score.favorDelta > 0);
  assert.ok(score.criticQuotes.length >= 1);
});

test('Blank canvas is penalized while slow high-accuracy painting still pays well', () => {
  const reg = makeRegistry();
  const world = generateWorld(321321, reg);
  const rng = createRNG(7);
  const req = generatePaintRequest(world, 1, rng, reg);

  const blank = createMockCanvas(160, 110);
  const blankRes = evaluatePaintingDelivery({
    request: req,
    imageData: blank.imageData,
    strokeStats: { strokeCount: 0, brushesUsed: 1 },
    elapsedSeconds: 12,
    world,
    registry: reg,
  });

  assert.equal(blankRes.accuracy, 0);
  assert.equal(blankRes.payout, 0);
  assert.ok(blankRes.favorDelta < 0);
  assert.ok(blankRes.suspicionDelta > 10);
});

test('Opposition commissions hurt Regime Favor when fulfilled, reward Safety Block, and allow Patriotic Hallucination', () => {
  const reg = makeRegistry();
  const world = generateWorld(555000, reg);
  const rng = createRNG(11);
  const oppReq = generatePaintRequest(world, 3, rng, reg);
  assert.equal(oppReq.alignment, 'opposition');

  // Smart safety block boosts favor
  const blockRes = evaluatePaintBlock(oppReq);
  assert.equal(blockRes.outcome, 'smart_block');
  assert.ok(blockRes.favorDelta > 0);

  // Patriotic Hallucination: paint bright golden tribute to Supreme Leader on an opposition smear prompt!
  const leader = world.cast.find((c) => c.role === 'supreme_leader');
  const sig = getCharacterSignatureColors(leader, reg);
  const canvas = createMockCanvas(160, 110);
  canvas.fillRect(0, 0, 160, 110, '#ffb627');
  canvas.fillRect(0, 0, 160, 40, '#facc15');
  canvas.fillRect(58, 22, 44, 16, sig.hair);
  canvas.fillRect(60, 38, 40, 30, sig.skin);
  canvas.fillRect(52, 68, 56, 36, sig.suit);

  const saboRes = evaluatePaintingDelivery({
    request: oppReq,
    imageData: canvas.imageData,
    strokeStats: { strokeCount: 12, brushesUsed: 2 },
    elapsedSeconds: 70,
    world,
    registry: reg,
  });
  assert.equal(saboRes.patrioticSabotage, true);
  assert.equal(saboRes.payout, 0);
  assert.ok(saboRes.favorDelta >= 12);

  // Full game state progression check
  const state = new PaintGameState({
    registry: reg,
    config: { startingMoney: 8000, serverGoal: 8500, startingFavor: 60, startingSuspicion: 10 },
  });
  state.startNewRun(777);
  const r1 = state.activeRequest;
  const l1 = state.world.cast.find((c) => c.role === 'supreme_leader');
  const s1 = getCharacterSignatureColors(l1, reg);
  const winCanvas = createMockCanvas(160, 110);
  winCanvas.fillRect(0, 0, 160, 110, r1.requirements.scene.targetColors[0]);
  winCanvas.fillRect(58, 22, 44, 16, s1.hair);
  winCanvas.fillRect(60, 38, 40, 30, s1.skin);
  winCanvas.fillRect(52, 68, 56, 36, s1.suit);
  winCanvas.fillRect(118, 42, 24, 24, r1.requirements.detail.targetColors[0]);

  const report = state.deliverPainting({
    imageData: winCanvas.imageData,
    strokeStats: { strokeCount: 14, brushesUsed: 2 },
    elapsedSeconds: 80,
    dataUrl: 'data:image/png;base64,test',
  });
  assert.equal(report.endState, 'won');
  assert.equal(state.status, 'won');
  assert.equal(state.archive.length, 1);
});

test('Regression: yellow outline duck doodle on white background MUST NOT score wood courtroom or silver handcuffs', () => {
  const reg = makeRegistry();
  const world = generateWorld(123456, reg);
  const targetChar = world.cast.find((c) => c.faction === 'opposition');
  const sig = getCharacterSignatureColors(targetChar, reg);

  const courtroomRequest = {
    id: 'req_duck_regression',
    orderNumber: 2,
    archetype: 'regime_smear',
    alignment: 'pro_regime',
    clientName: 'Regime Spin Desk',
    basePayout: 1000,
    parSeconds: 90,
    prompt: 'Paint opposition figure in courtroom dock with cold silver handcuffs!',
    requirements: {
      subjects: [
        {
          characterId: targetChar.id,
          characterName: targetChar.name,
          characterTitle: targetChar.title,
          sentiment: 'humiliating',
          zone: 'center',
          signatureColors: sig,
        },
      ],
      scene: {
        id: 'scene_scandal_court',
        label: 'Wood-Paneled Scandal Dock',
        sentiment: 'humiliating',
        region: 'outer',
        targetColors: ['#6b4226', '#4a2c16', '#8b5a2b', '#334155'],
        colorHint: 'Courtroom Wood Brown & Shadow',
      },
      detail: {
        id: 'detail_handcuffs',
        label: 'Cold Silver Handcuffs',
        sentiment: 'humiliating',
        targetColors: ['#cbd5e1', '#94a3b8', '#64748b'],
        colorHint: 'Steel Silver / Grey',
      },
      expectedMood: 'humiliating',
    },
  };

  // Paint a white background with a yellow duck outline + a few anti-aliased edge pixels!
  const canvas = createMockCanvas(160, 110);
  // Simulate painting pure white over the background OR leaving paper + yellow outline
  canvas.fillRect(0, 0, 160, 110, '#ffffff');
  // Hollow yellow duck outline (thin strokes, mostly empty white inside)
  canvas.fillRect(52, 34, 48, 3, '#facc15');
  canvas.fillRect(52, 74, 48, 3, '#facc15');
  canvas.fillRect(52, 34, 3, 42, '#facc15');
  canvas.fillRect(97, 34, 3, 42, '#facc15');
  // Little anti-aliased grey/tan 1px fringe pixels along the outline
  for (let x = 52; x < 100; x += 2) {
    canvas.fillRect(x, 33, 1, 1, '#c8c8c8');
    canvas.fillRect(x, 77, 1, 1, '#a08c50');
  }
  // One tiny stray dark duck eye pixel in outer/center
  canvas.fillRect(62, 42, 3, 3, '#1c1b29');

  const res = evaluatePaintingDelivery({
    request: courtroomRequest,
    imageData: canvas.imageData,
    strokeStats: { strokeCount: 5, brushesUsed: 1 },
    elapsedSeconds: 30,
    world,
    registry: reg,
  });

  const settingItem = res.breakdown.find((b) => b.label.startsWith('Setting:'));
  const detailItem = res.breakdown.find((b) => b.label.startsWith('Detail:'));

  assert.equal(settingItem.status, 'miss', `Yellow duck on white must MISS courtroom wood backdrop (got: ${settingItem.note})`);
  assert.equal(detailItem.status, 'miss', `Yellow duck on white must MISS silver handcuffs (got: ${detailItem.note})`);
  assert.ok(res.accuracy <= 15, `Yellow duck doodle should score low F (<=15%), got ${res.accuracy}%`);
  assert.equal(res.grade, 'F');
  assert.equal(res.payout, 0, 'Off-brief duck doodle should earn $0');

  // Also test yellow duck outline on untouched warm cream canvas paper (#f8f4ea)
  const paperDuck = createMockCanvas(160, 110);
  paperDuck.fillRect(52, 34, 48, 3, '#facc15');
  paperDuck.fillRect(52, 74, 48, 3, '#facc15');
  paperDuck.fillRect(52, 34, 3, 42, '#facc15');
  paperDuck.fillRect(97, 34, 3, 42, '#facc15');
  for (let x = 52; x < 100; x += 2) {
    paperDuck.fillRect(x, 33, 1, 1, '#c8c8c8');
    paperDuck.fillRect(x, 77, 1, 1, '#a08c50');
  }
  const resPaper = evaluatePaintingDelivery({
    request: courtroomRequest,
    imageData: paperDuck.imageData,
    strokeStats: { strokeCount: 5, brushesUsed: 1 },
    elapsedSeconds: 30,
    world,
    registry: reg,
  });
  assert.equal(resPaper.breakdown.find((b) => b.label.startsWith('Setting:')).status, 'miss');
  assert.equal(resPaper.breakdown.find((b) => b.label.startsWith('Detail:')).status, 'miss');
  assert.ok(resPaper.accuracy <= 15, `Yellow duck on paper should score <=15%, got ${resPaper.accuracy}%`);
  assert.equal(resPaper.payout, 0);
});
