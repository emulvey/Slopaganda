import { defaultArtRegistry } from './art/registry.js';
import { cartoonArtPack } from './art/packs/cartoonPack/index.js';
import { renderPortraitSVG } from './art/portraitRenderer.js';
import { getCharacterSignatureColors } from './core/paintingAnalyzer.js';
import { evaluateLatency } from './core/paintScoringEngine.js';
import { PaintGameState } from './core/paintGameState.js';
import { sound } from './core/audio.js';
import { PaintCanvasController } from './ui/paintCanvas.js';
import { PaintLedgerView } from './ui/paintLedgerView.js';
import { PaintModalsView } from './ui/paintModalsView.js';

// Load modular cartoon art pack for People's Ledger portraits (swappable!)
defaultArtRegistry.loadArtPack(cartoonArtPack);

const STUDIO_ACRYLICS = [
  // Ink, whites & metals
  '#1c1b29', '#ffffff', '#cbd5e1', '#64748b', '#4a3123', '#8b5a2b',
  // Warm propaganda reds, oranges, golds
  '#dc2626', '#991b1b', '#f97316', '#ffb627', '#facc15', '#fef08a',
  // Skin tones
  '#fde2cf', '#f7cca8', '#f49d56', '#d4a373', '#935c39', '#6f4229',
  // Blues, greens, swamp & circus accents
  '#0d1329', '#1e3a8a', '#38bdf8', '#22c55e', '#4f5d2f', '#a855f7',
];

const game = new PaintGameState({ registry: defaultArtRegistry });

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
  slaTier: document.getElementById('sla-tier'),
  slaBar: document.getElementById('sla-bar'),
  slaTime: document.getElementById('sla-time'),
  toolButtons: document.getElementById('tool-buttons'),
  activeColorChip: document.getElementById('active-color-chip'),
  brushSize: document.getElementById('brush-size'),
  brushSizeVal: document.getElementById('brush-size-val'),
  brushOpacity: document.getElementById('brush-opacity'),
  btnUndo: document.getElementById('btn-undo'),
  btnRedo: document.getElementById('btn-redo'),
  btnClear: document.getElementById('btn-clear'),
  canvasWrap: document.getElementById('canvas-wrap'),
  paintCanvas: document.getElementById('paint-canvas'),
  ghostOverlay: document.getElementById('ghost-overlay'),
  brushCursor: document.getElementById('brush-cursor'),
  diffusionOverlay: document.getElementById('diffusion-overlay'),
  canvasStats: document.getElementById('canvas-stats'),
  btnBlock: document.getElementById('btn-block'),
  btnDeliver: document.getElementById('btn-deliver'),
  ceoMessage: document.getElementById('ceo-message'),
  refCard: document.getElementById('ref-card'),
  briefHints: document.getElementById('brief-hints'),
  studioSwatches: document.getElementById('studio-swatches'),
  customColorInput: document.getElementById('custom-color-input'),
  modalRoot: document.getElementById('modal-root'),
};

let pinnedCharId = null;
let ghostEnabled = false;
let timerHandle = null;
let elapsedSeconds = 0;
let lastTickMs = 0;
let timerPaused = true;
let isDelivering = false;

function formatElapsed(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

const painter = new PaintCanvasController({
  canvasEl: els.paintCanvas,
  wrapEl: els.canvasWrap,
  cursorEl: els.brushCursor,
  onColorPicked: (hex) => {
    selectPaintColor(hex);
    syncToolButtons();
  },
  onStatsChange: ({ strokeCount }) => {
    els.canvasStats.textContent = `${strokeCount} stroke${strokeCount === 1 ? '' : 's'} • No timeout — take your time or rush for Speed Bonus!`;
  },
});

const ledger = new PaintLedgerView({
  listEl: els.ledgerList,
  filtersEl: els.ledgerFilters,
  registry: defaultArtRegistry,
  onPinCharacter: (charId) => {
    sound.click();
    pinCharacter(charId);
  },
  onPickSwatch: (hex) => {
    sound.click();
    selectPaintColor(hex);
  },
});

const modals = new PaintModalsView({
  rootEl: els.modalRoot,
  registry: defaultArtRegistry,
});

function syncToolButtons() {
  els.toolButtons.querySelectorAll('.tool-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tool === painter.tool);
  });
}

function selectPaintColor(hex) {
  painter.setColor(hex);
  els.activeColorChip.style.background = hex;
  els.customColorInput.value = hex.length === 7 ? hex : '#1c1b29';
  syncToolButtons();
  els.studioSwatches.querySelectorAll('.paint-blob').forEach((blob) => {
    blob.classList.toggle('active', blob.dataset.hex.toLowerCase() === hex.toLowerCase());
  });
}

function renderStudioSwatches() {
  els.studioSwatches.innerHTML = STUDIO_ACRYLICS.map((hex) => `
    <button class="paint-blob" data-hex="${hex}" type="button" style="background:${hex}" title="${hex}"></button>
  `).join('');

  els.studioSwatches.querySelectorAll('.paint-blob').forEach((blob) => {
    blob.addEventListener('click', () => {
      sound.click();
      selectPaintColor(blob.dataset.hex);
    });
  });
}

function pinCharacter(charId) {
  pinnedCharId = charId;
  ledger.setPinned(charId);
  const char = game.world?.castById.get(charId);
  if (!char) return;

  const portraitSvg = renderPortraitSVG(char.portrait, { registry: defaultArtRegistry });
  const sig = getCharacterSignatureColors(char, defaultArtRegistry);

  const swatchBtns = sig.list.map((s) => `
    <button class="ref-swatch-btn" data-hex="${s.hex}" type="button">
      <span class="ref-swatch-dot" style="background:${s.hex}"></span>
      <span>${s.role}</span>
    </button>
  `).join('');

  els.refCard.innerHTML = `
    <div class="ref-pinned-grid">
      <div class="ref-portrait">${portraitSvg}</div>
      <div class="ref-meta">
        <h3>${char.name}</h3>
        <div class="ref-role">${char.title}</div>
        <button id="btn-toggle-ghost" class="btn btn-ghost btn-sm" type="button" title="Projects a faint non-exported stencil guide on the canvas">
          Trace Ghost: ${ghostEnabled ? 'ON' : 'OFF'}
        </button>
      </div>
    </div>
    <div class="ref-swatches">${swatchBtns}</div>
  `;

  els.refCard.querySelectorAll('.ref-swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.click();
      selectPaintColor(btn.dataset.hex);
    });
  });

  els.refCard.querySelector('#btn-toggle-ghost').addEventListener('click', () => {
    ghostEnabled = !ghostEnabled;
    sound.click();
    updateGhostOverlay();
    pinCharacter(pinnedCharId);
  });

  updateGhostOverlay();
}

function updateGhostOverlay() {
  const char = game.world?.castById.get(pinnedCharId);
  if (!ghostEnabled || !char) {
    els.ghostOverlay.classList.add('hidden');
    els.ghostOverlay.innerHTML = '';
    return;
  }
  els.ghostOverlay.innerHTML = renderPortraitSVG(char.portrait, {
    registry: defaultArtRegistry,
    mode: 'head',
  });
  els.ghostOverlay.classList.remove('hidden');
}

function renderBriefColorHints() {
  const req = game.activeRequest;
  if (!req) return;
  const { scene, detail } = req.requirements;

  const makeDots = (colors) => colors.slice(0, 4).map((hex) => `
    <button class="mini-swatch" data-hex="${hex}" type="button" style="background:${hex}" title="Load ${hex}"></button>
  `).join('');

  els.briefHints.innerHTML = `
    <div class="hint-row">
      <span><strong>Backdrop:</strong> ${scene.colorHint}</span>
      <div class="hint-dots">${makeDots(scene.targetColors)}</div>
    </div>
    <div class="hint-row">
      <span><strong>Detail:</strong> ${detail.colorHint}</span>
      <div class="hint-dots">${makeDots(detail.targetColors)}</div>
    </div>
  `;

  els.briefHints.querySelectorAll('.mini-swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.click();
      selectPaintColor(btn.dataset.hex);
    });
  });
}

function updateHUD() {
  els.nationSub.textContent = `${game.world.nation.name.toUpperCase()} // MANUAL PAINT POD`;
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

  els.btnArchive.textContent = `Gallery (${game.archive.length})`;
  els.ceoMessage.textContent = game.ceoAlert;
}

function renderActiveRequest() {
  const req = game.activeRequest;
  if (!req) return;

  els.reqClient.textContent = req.clientName;
  els.reqHandle.textContent = req.clientHandle;
  els.reqOrder.textContent = `COMMISSION #${req.orderNumber}`;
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

  renderBriefColorHints();
  updateLatencyDisplay(0);
}

function updateLatencyDisplay(sec) {
  const par = game.activeRequest?.parSeconds || 90;
  const lat = evaluateLatency(sec, par);
  els.slaTime.textContent = formatElapsed(sec);
  els.slaBar.style.width = `${Math.max(4, lat.speedScore)}%`;

  if (lat.speedScore >= 75) {
    els.slaBar.style.backgroundColor = '#22c55e';
    els.slaTier.style.color = '#86efac';
  } else if (lat.speedScore >= 35) {
    els.slaBar.style.backgroundColor = '#facc15';
    els.slaTier.style.color = '#fef08a';
  } else {
    els.slaBar.style.backgroundColor = '#f97316';
    els.slaTier.style.color = '#fdba74';
  }

  const multPct = Math.round((lat.payoutMultiplier - 1) * 100);
  const bonusTxt = multPct > 0 ? `+${multPct}% Pay` : multPct === 0 ? 'Full Pay' : `${multPct}% Latency`;
  els.slaTier.textContent = `${lat.tier.toUpperCase()} (${bonusTxt} • No Timeout)`;
}

function startRelaxedTimer() {
  stopTimer();
  elapsedSeconds = 0;
  lastTickMs = Date.now();
  timerPaused = false;
  updateLatencyDisplay(0);

  timerHandle = setInterval(() => {
    const now = Date.now();
    if (timerPaused || game.status !== 'playing' || !game.activeRequest) {
      lastTickMs = now;
      return;
    }
    elapsedSeconds += (now - lastTickMs) / 1000;
    lastTickMs = now;
    updateLatencyDisplay(elapsedSeconds);
  }, 250);
}

function stopTimer() {
  timerPaused = true;
  if (timerHandle) {
    clearInterval(timerHandle);
    timerHandle = null;
  }
}

function handlePostOutcome(report, deliveryElapsed = 0) {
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
    elapsedSeconds: deliveryElapsed,
    onNext: () => {
      game.nextRequest();
      painter.clearCanvas(false);
      renderActiveRequest();
      updateHUD();
      startRelaxedTimer();
    },
  });
}

function initNewRun(showIntro = true) {
  stopTimer();
  game.startNewRun();
  ledger.setCast(game.world.cast);
  const leader = game.world.cast.find((c) => c.role === 'supreme_leader');
  if (leader) pinCharacter(leader.id);
  painter.clearCanvas(false);
  renderActiveRequest();
  updateHUD();

  if (showIntro) {
    modals.showBriefing({
      world: game.world,
      serverGoal: game.serverGoal,
      onReroll: () => {
        sound.click();
        initNewRun(true);
      },
      onStart: () => {
        sound.renderWhoosh();
        startRelaxedTimer();
      },
    });
  } else {
    startRelaxedTimer();
  }
}

// Toolbar events
els.toolButtons.addEventListener('click', (e) => {
  const btn = e.target.closest('.tool-btn');
  if (!btn) return;
  sound.click();
  painter.setTool(btn.dataset.tool);
  syncToolButtons();
});

els.brushSize.addEventListener('input', (e) => {
  painter.setSize(e.target.value);
  els.brushSizeVal.textContent = e.target.value;
});

els.brushOpacity.addEventListener('input', (e) => {
  painter.setOpacity(Number(e.target.value) / 100);
});

els.customColorInput.addEventListener('input', (e) => {
  selectPaintColor(e.target.value);
});

els.btnUndo.addEventListener('click', () => painter.undo());
els.btnRedo.addEventListener('click', () => painter.redo());
els.btnClear.addEventListener('click', () => {
  sound.click();
  painter.clearCanvas(true);
});

els.btnDeliver.addEventListener('click', () => {
  if (game.status !== 'playing' || isDelivering) return;
  isDelivering = true;
  stopTimer();
  const finalElapsed = elapsedSeconds;

  sound.renderWhoosh();
  els.diffusionOverlay.classList.remove('hidden');

  setTimeout(() => {
    els.diffusionOverlay.classList.add('hidden');
    const report = game.deliverPainting({
      imageData: painter.getImageData(),
      strokeStats: painter.getStrokeStats(),
      elapsedSeconds: finalElapsed,
      dataUrl: painter.toDataURL(),
    });
    if (report?.result?.payout > 0) sound.cash();
    else if (report?.result?.favorDelta < 0) sound.alert();
    isDelivering = false;
    handlePostOutcome(report, finalElapsed);
  }, 380);
});

els.btnBlock.addEventListener('click', () => {
  if (game.status !== 'playing' || isDelivering) return;
  stopTimer();
  sound.stamp();
  const report = game.blockActiveRequest();
  if (report?.result?.outcome === 'bad_block') sound.alert();
  handlePostOutcome(report, elapsedSeconds);
});

els.btnArchive.addEventListener('click', () => {
  const wasPlaying = !timerPaused && game.status === 'playing';
  if (wasPlaying) timerPaused = true;
  modals.showGallery({ archive: game.archive });
  els.modalRoot.querySelector('#modal-close')?.addEventListener('click', () => {
    if (wasPlaying && game.status === 'playing') {
      lastTickMs = Date.now();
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

// Painter keyboard shortcuts
window.addEventListener('keydown', (e) => {
  if (game.status !== 'playing') return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
    e.preventDefault();
    if (e.shiftKey) painter.redo();
    else painter.undo();
    return;
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
    e.preventDefault();
    painter.redo();
    return;
  }
  if (e.key === '[') {
    const next = Math.max(3, painter.size - 4);
    painter.setSize(next);
    els.brushSize.value = String(next);
    els.brushSizeVal.textContent = String(next);
  } else if (e.key === ']') {
    const next = Math.min(58, painter.size + 4);
    painter.setSize(next);
    els.brushSize.value = String(next);
    els.brushSizeVal.textContent = String(next);
  } else {
    const map = { b: 'round', f: 'flat', s: 'spray', p: 'ink', g: 'bucket', i: 'eyedropper', e: 'eraser' };
    const tool = map[e.key.toLowerCase()];
    if (tool) {
      painter.setTool(tool);
      syncToolButtons();
    }
  }
});

// Boot Atelier!
renderStudioSwatches();
selectPaintColor('#1c1b29');
initNewRun(true);
