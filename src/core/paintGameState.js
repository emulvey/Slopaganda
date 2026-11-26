import { createRNG } from './rng.js';
import { generateWorld } from './worldGenerator.js';
import { generatePaintRequest } from './paintRequestGenerator.js';
import { evaluatePaintingDelivery, evaluatePaintBlock } from './paintScoringEngine.js';
import { defaultArtRegistry } from '../art/registry.js';

export const DEFAULT_PAINT_CONFIG = {
  startingMoney: 500,
  serverGoal: 8500,
  startingFavor: 65,
  startingSuspicion: 10,
};

export class PaintGameState {
  constructor({ registry = defaultArtRegistry, config = {} } = {}) {
    this.registry = registry;
    this.config = { ...DEFAULT_PAINT_CONFIG, ...config };
    this.status = 'title'; // 'title' | 'playing' | 'report' | 'won' | 'lost_regime' | 'lost_suspicion'
    this.world = null;
    this.rng = null;
    this.seed = '';
    this.money = this.config.startingMoney;
    this.serverGoal = this.config.serverGoal;
    this.regimeFavor = this.config.startingFavor;
    this.suspicion = this.config.startingSuspicion;
    this.orderNumber = 0;
    this.completedCount = 0;
    this.blockedCount = 0;
    this.activeRequest = null;
    this.lastReport = null;
    this.archive = []; // Framed PNG paintings for your exhibition gallery!
    this.ceoAlert = '';
  }

  startNewRun(seed = Math.floor(Math.random() * 900000 + 100000)) {
    this.seed = String(seed);
    this.rng = createRNG(`${this.seed}_paint_orders`);
    this.world = generateWorld(this.seed, this.registry);
    this.money = this.config.startingMoney;
    this.serverGoal = this.config.serverGoal;
    this.regimeFavor = this.config.startingFavor;
    this.suspicion = this.config.startingSuspicion;
    this.orderNumber = 0;
    this.completedCount = 0;
    this.blockedCount = 0;
    this.archive = [];
    this.lastReport = null;
    this.status = 'playing';
    this.ceoAlert = `CEO CHAD (Slack): "Grab a brush! Our GPU cluster is toasted—paint hand-crafted 'AI slopaganda' until we earn $${this.serverGoal.toLocaleString()} for a new server. Take your time to nail the likeness, but faster renders pay a Speed Bonus!"`;
    this.nextRequest();
    return this;
  }

  nextRequest() {
    this.orderNumber += 1;
    this.activeRequest = generatePaintRequest(this.world, this.orderNumber, this.rng, this.registry);
    this.status = 'playing';
    return this.activeRequest;
  }

  applyDeltas({ payout = 0, favorDelta = 0, suspicionDelta = 0 }) {
    this.money = Math.max(0, this.money + payout);
    this.regimeFavor = Math.max(0, Math.min(100, this.regimeFavor + favorDelta));
    this.suspicion = Math.max(0, Math.min(100, this.suspicion + suspicionDelta));
  }

  checkEndState() {
    if (this.regimeFavor <= 0) {
      this.status = 'lost_regime';
      return this.status;
    }
    if (this.suspicion >= 100) {
      this.status = 'lost_suspicion';
      return this.status;
    }
    if (this.money >= this.serverGoal) {
      this.status = 'won';
      return this.status;
    }
    return null;
  }

  deliverPainting({ imageData, strokeStats, elapsedSeconds, dataUrl = '' }) {
    if (!this.activeRequest) return null;
    const req = this.activeRequest;
    const result = evaluatePaintingDelivery({
      request: req,
      imageData,
      strokeStats,
      elapsedSeconds,
      world: this.world,
      registry: this.registry,
    });

    this.applyDeltas(result);
    this.completedCount += 1;

    this.archive.unshift({
      orderNumber: req.orderNumber,
      clientName: req.clientName,
      alignment: req.alignment,
      prompt: req.prompt,
      accuracy: result.accuracy,
      grade: result.grade,
      payout: result.payout,
      favorDelta: result.favorDelta,
      elapsedSeconds: Math.round(elapsedSeconds),
      criticQuote: result.criticQuotes[0] || '',
      dataUrl,
    });

    this.updateCeoComment(req, result);

    const endState = this.checkEndState();
    this.lastReport = {
      type: 'delivery',
      request: req,
      result,
      dataUrl,
      endState,
    };
    if (!endState) {
      this.status = 'report';
    }
    return this.lastReport;
  }

  blockActiveRequest() {
    if (!this.activeRequest) return null;
    const req = this.activeRequest;
    const result = evaluatePaintBlock(req);
    this.applyDeltas(result);
    this.blockedCount += 1;

    if (result.outcome === 'smart_block') {
      this.ceoAlert = 'CEO CHAD (Slack): "Smart call! Blaming the Safety Filter keeps the Ministry happy!"';
    } else if (result.outcome === 'bad_block') {
      this.ceoAlert = 'CEO CHAD (Slack): "NEVER safety-block the Ministry of Optics! The Minister is throwing chairs!"';
    }

    const endState = this.checkEndState();
    this.lastReport = {
      type: 'block',
      request: req,
      result,
      endState,
    };
    if (!endState) {
      this.status = 'report';
    }
    return this.lastReport;
  }

  updateCeoComment(req, result) {
    if (result.patrioticSabotage) {
      this.ceoAlert = 'CEO CHAD (Slack): "Genius!! You painted a golden Supreme Leader tribute on an opposition commission! Zero burner pay, massive Ministry love!"';
    } else if (req.alignment === 'opposition' && result.payout > 0) {
      this.ceoAlert = `CEO CHAD (Slack): "That's $${result.payout.toLocaleString()} in spicy opposition money! Careful though—our Regime Favor took a hit!"`;
    } else if (result.favorDelta <= -14) {
      this.ceoAlert = 'CEO CHAD (Slack): "Whoa, the Palace HATED that painting! Paint something dazzlingly pro-regime next!"';
    } else if (result.accuracy >= 80) {
      this.ceoAlert = `CEO CHAD (Slack): "Grade ${result.grade}! Pure Passpartout-level propaganda! Only $${Math.max(0, this.serverGoal - this.money).toLocaleString()} left to replace the server!"`;
    } else {
      this.ceoAlert = `CEO CHAD (Slack): "Tip: Click a character's color swatches in the People's Ledger to nail their exact skin, hair, and outfit tones!"`;
    }
  }
}
