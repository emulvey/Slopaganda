import { defaultArtRegistry } from './art/registry.js';
import { cartoonArtPack } from './art/packs/cartoonPack/index.js';
import { GameState, createEmptyComposition } from './core/gameState.js';
import { sound } from './core/audio.js';
import { CanvasController } from './ui/canvasController.js';
import { LedgerView } from './ui/ledgerView.js';
import { StudioPaletteView } from './ui/studioView.js';
import { ModalsView } from './ui/modalsView.js';

// Load the modular default cartoon art pack into the central registry.
// To swap art objects later, call defaultArtRegistry.loadArtPack(yourPack)
// or defaultArtRegistry.overrideAssetVisual(category, id, { src: '...' }).
defaultArtRegistry.loadArtPack(cartoonArtPack);

const game = new GameState({ registry: defaultArtRegistry });

const els = {
  nationSub: document.getElementById('nation-sub'),
  seedChip: document.getElementById('seed-chip'),
  moneyVal: document.getElementById('hud-money-val'),
  moneyBar: document.getElementById('hud-money-bar'),
  favorVal: document.getElementById('hud-favor-val'),
  favorBar: document.getElementById('hud-favor-bar'),
  favorBox: document.querySelector('.meter-favor'),
  suspVal: document.getElementById('hud-suspicion-val'),
  suspBar: document.getElementById('hud-suspicion-bar'),
  suspBox: document.querySelector('.meter-suspicion'),
  btnArchive: document.getElementById('btn-archive'),
  btnSound: document.getElementById('btn-sound'),
  btnNewRun: document.getElementById('btn-new-run'),
  ledgerList: document.getElementById('ledger-list'),
  ledgerFilters: document.getElementById('ledger-filters'),
  promptTicket: document.getElementById('prompt-ticket'),
  reqBadge: document.getElementById('req-badge'),
  reqClient: document.getElementById('req-client'),
  reqHandle: document.getElementById('req-handle'),
  reqOrder: document.getElementById('req-order'),
  reqPayout: document.getElementById('req-payout'),
  reqPrompt: document.getElementById('req-prompt'),
  slaBar: document.getElementById('sla-bar'),
  slaTime: document.getElementById('sla-time'),
  canvasStage: document.getElementById('canvas-stage'),
  diffusionOverlay: document.getElementById('diffusion-overlay'),
  inspectorBar: document.getElementById('inspector-bar'),
  btnClear: document.getElementById('btn-clear'),
  btnBlock: document.getElementById('btn-block'),
  btnDeliver: document.getElementById('btn-deliver'),
  ceoMessage: document.getElementById('ceo-message'),
  paletteTabs: document.getElementById('palette-tabs'),
  paletteGrid: document.getElementById('palette-grid'),
  modalRoot: document.getElementById('modal-root'),
};

let defaultPoseId = 'pose_muscular_hero';
let timerHandle = null;
let elapsedSeconds = 0;
let lastTickMs = 0;
let timerPaused = true;
let isDelivering = false;

const canvas = new CanvasController({
  stageEl: els.canvasStage,
  inspectorEl: els.inspectorBar,
  registry: defaultArtRegistry,
  getCastById: () => game.world?.castById || new Map(),
  onChange: syncPaletteSelection,
});

const ledger = new LedgerView({
  listEl: els.ledgerList,
  filtersEl: els.ledgerFilters,
  registry: defaultArtRegistry,
  onSelectCharacter: (charId) => {
    if (game.status !== 'playing') return;
    canvas.addCharacter(charId, defaultPoseId);
  },
});

const palette = new StudioPaletteView({
  tabsEl: els.paletteTabs,
  gridEl: els.paletteGrid,
  registry: defaultArtRegistry,
  onPickAsset: (category, assetId) => {
    if (game.status !== 'playing') return;
    if (category === 'backgrounds') {
      canvas.setBackground(assetId);
    } else if (category === 'poses') {
      defaultPoseId = assetId;
      canvas.applyPoseToSelected(assetId);
      syncPaletteSelection();
    } else if (category === 'props') {
      canvas.addProp(assetId);
    } else if (category === 'filters') {
      canvas.setFilter(assetId);
    } else if (category === 'stamps') {
      canvas.setStamp(assetId);
    }
  },
});

const modals = new ModalsView({
  rootEl: els.modalRoot,
  registry: defaultArtRegistry,
});

function syncPaletteSelection() {
  const selected = canvas.getSelectedItem();
  palette.setActiveState({
    backgroundId: canvas.composition.backgroundId,
    poseId: selected?.kind === 'character' ? selected.poseId : defaultPoseId,
    filterId: canvas.composition.filterId,
    stampId: canvas.composition.stampId,
  });
}

function updateHUD() {
  els.nationSub.textContent = `${game.world.nation.name.toUpperCase()} // INFERENCE POD`;
  els.seedChip.textContent = `SEED ${game.seed}`;

  const moneyPct = Math.min(100, Math.round((game.money / game.serverGoal) * 100));
  els.moneyVal.textContent = `$${game.money.toLocaleString()} / $${game.serverGoal.toLocaleString()}`;
  els.moneyBar.style.width = `${moneyPct}%`;

  els.favorVal.textContent = `${game.regimeFavor} / 100`;
  els.favorBar.style.width = `${game.regimeFavor}%`;
  els.favorBox.classList.toggle('danger', game.regimeFavor <= 25);

  els.suspVal.textContent = `${game.suspicion}%`;
  els.suspBar.style.width = `${game.suspicion}%`;
  els.suspBox.classList.toggle('danger', game.suspicion >= 70);

  els.btnArchive.textContent = `Archive (${game.archive.length})`;
  els.ceoMessage.textContent = game.ceoAlert;
}

function renderActiveRequest() {
  const req = game.activeRequest;
  if (!req) return;

  els.reqClient.textContent = req.clientName;
  els.reqHandle.textContent = req.clientHandle;
  els.reqOrder.textContent = `PROMPT #${req.orderNumber}`;
  els.reqPayout.textContent = `+$${req.basePayout.toLocaleString()}`;
  els.reqPrompt.textContent = req.prompt;

  els.reqBadge.textContent = req.clientBadge;
  els.reqBadge.className = 'badge ' + (
    req.alignment === 'opposition'
      ? 'badge-opposition'
      : req.alignment === 'neutral'
        ? 'badge-neutral'
        : 'badge-regime'
  );
  els.promptTicket.classList.toggle('risk-high', req.alignment === 'opposition');

  // Reset SLA bar display
  els.slaBar.style.width = '100%';
  els.slaBar.style.backgroundColor = '#22c55e';
  els.slaTime.textContent = `${req.timeLimit}s`;
}

function startTimer() {
  stopTimer();
  elapsedSeconds = 0;
  lastTickMs = Date.now();
  timerPaused = false;

  timerHandle = setInterval(() => {
    const now = Date.now();
    if (timerPaused || game.status !== 'playing' || !game.activeRequest) {
      lastTickMs = now;
      return;
    }
    elapsedSeconds += (now - lastTickMs) / 1000;
    lastTickMs = now;
    const remaining = Math.max(0, game.activeRequest.timeLimit - elapsedSeconds);
    const ratio = remaining / game.activeRequest.timeLimit;

    els.slaBar.style.width = `${Math.max(0, ratio * 100)}%`;
    els.slaBar.style.backgroundColor = ratio > 0.45 ? '#22c55e' : ratio > 0.2 ? '#f59e0b' : '#ef4444';
    els.slaTime.textContent = `${Math.ceil(remaining)}s`;

    if (remaining <= 0) {
      stopTimer();
      sound.alert();
      const report = game.timeoutActiveRequest();
      handlePostOutcome(report);
    }
  }, 150);
}

function stopTimer() {
  timerPaused = true;
  if (timerHandle) {
    clearInterval(timerHandle);
    timerHandle = null;
  }
}

function handlePostOutcome(report) {
  updateHUD();
  if (report?.endState) {
    if (game.status === 'won') sound.victory();
    else sound.alert();
    modals.showEndScreen({
      state: game,
      onRestart: () => initNewRun(true),
    });
    return;
  }

  modals.showReport({
    report,
    onNext: () => {
      game.nextRequest();
      canvas.setComposition(createEmptyComposition(defaultArtRegistry));
      renderActiveRequest();
      updateHUD();
      startTimer();
    },
  });
}

function initNewRun(showIntroModal = true) {
  stopTimer();
  game.startNewRun();
  ledger.setCast(game.world.cast);
  canvas.setComposition(createEmptyComposition(defaultArtRegistry));
  renderActiveRequest();
  updateHUD();
  syncPaletteSelection();

  if (showIntroModal) {
    modals.showBriefing({
      world: game.world,
      serverGoal: game.serverGoal,
      onReroll: () => {
        sound.click();
        initNewRun(true);
      },
      onStart: () => {
        sound.renderWhoosh();
        startTimer();
      },
    });
  } else {
    startTimer();
  }
}

// Button listeners
els.btnDeliver.addEventListener('click', () => {
  if (game.status !== 'playing' || isDelivering) return;
  isDelivering = true;
  stopTimer();
  const elapsed = elapsedSeconds;

  // Brief satirical "diffusion denoising" flash so it feels like a fake AI engine!
  sound.renderWhoosh();
  els.diffusionOverlay.classList.remove('hidden');

  setTimeout(() => {
    els.diffusionOverlay.classList.add('hidden');
    const cleanSvg = canvas.exportCleanSVG(`ord_${game.orderNumber}`);
    const report = game.deliverComposition(canvas.composition, elapsed, cleanSvg);
    if (report?.result?.payout > 0) sound.cash();
    else if (report?.result?.favorDelta < 0) sound.alert();
    isDelivering = false;
    handlePostOutcome(report);
  }, 420);
});

els.btnBlock.addEventListener('click', () => {
  if (game.status !== 'playing' || isDelivering) return;
  stopTimer();
  sound.stamp();
  const report = game.blockActiveRequest();
  if (report?.result?.outcome === 'bad_block') sound.alert();
  handlePostOutcome(report);
});

els.btnClear.addEventListener('click', () => {
  if (game.status !== 'playing') return;
  sound.click();
  canvas.setComposition(createEmptyComposition(defaultArtRegistry));
});

els.btnArchive.addEventListener('click', () => {
  const wasPlaying = !timerPaused && game.status === 'playing';
  if (wasPlaying) timerPaused = true;
  modals.showArchive({ archive: game.archive });

  // Resume timer when archive closes
  const closeBtn = els.modalRoot.querySelector('#modal-close');
  closeBtn?.addEventListener('click', () => {
    if (wasPlaying && game.status === 'playing') {
      timerPaused = false;
    }
  });
});

els.btnSound.addEventListener('click', () => {
  sound.enabled = !sound.enabled;
  els.btnSound.textContent = sound.enabled ? 'SFX: ON' : 'SFX: OFF';
  if (sound.enabled) sound.click();
});

els.btnNewRun.addEventListener('click', () => {
  sound.click();
  initNewRun(true);
});

// Keyboard shortcuts for snappy play (Delete removes selected canvas item)
window.addEventListener('keydown', (e) => {
  if (game.status !== 'playing') return;
  if (e.key === 'Delete' || e.key === 'Backspace') {
    if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'SELECT') return;
    canvas.deleteSelected();
  }
});

// Boot the game!
initNewRun(true);
