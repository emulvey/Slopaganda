import { createRNG } from './rng.js';
import { generateWorld } from './worldGenerator.js';
import { generateRequest } from './requestGenerator.js';
import { evaluateDelivery, evaluateBlock, evaluateTimeout } from './scoringEngine.js';
import { defaultArtRegistry } from '../art/registry.js';

export const DEFAULT_CONFIG = {
  startingMoney: 500,
  serverGoal: 8500,
  startingFavor: 65,
  startingSuspicion: 10,
};

export function createEmptyComposition(registry = defaultArtRegistry) {
  const firstBg = registry.list('backgrounds')[0]?.id || 'bg_golden_sunset';
  return {
    backgroundId: firstBg,
    filterId: 'filter_none',
    stampId: 'stamp_none',
    items: [],
  };
}

export class GameState {
  constructor({ registry = defaultArtRegistry, config = {} } = {}) {
    this.registry = registry;
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.status = 'title'; // 'title' | 'playing' | 'report' | 'won' | 'lost_regime' | 'lost_suspicion'
    this.world = null;
    this.rng = null;
    this.money = this.config.startingMoney;
    this.serverGoal = this.config.serverGoal;
    this.regimeFavor = this.config.startingFavor;
    this.suspicion = this.config.startingSuspicion;
    this.orderNumber = 0;
    this.completedCount = 0;
    this.blockedCount = 0;
    this.activeRequest = null;
    this.lastReport = null;
    this.archive = []; // Saved creations for end-of-run Slop Gallery
    this.ceoAlert = '';
  }

  startNewRun(seed = Math.floor(Math.random() * 900000 + 100000)) {
    this.seed = String(seed);
    this.rng = createRNG(`${this.seed}_orders`);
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
    this.ceoAlert = `CEO CHAD (Slack): "I spilled my oat-milk cortado into the H10000 cluster! Get inside the Inference Pod and pretend to be our AI until we earn $${this.serverGoal.toLocaleString()} for a replacement server. DO NOT upset ${this.world.nation.shortName}'s Supreme Leader!"`;
    this.nextRequest();
    return this;
  }

  nextRequest() {
    this.orderNumber += 1;
    this.activeRequest = generateRequest(this.world, this.orderNumber, this.rng, this.registry);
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

  deliverComposition(composition, elapsedSeconds, renderedSvg = '') {
    if (!this.activeRequest) return null;
    const req = this.activeRequest;
    const result = evaluateDelivery({
      request: req,
      composition,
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
      svg: renderedSvg,
    });

    this.updateCeoComment(req, result);

    const endState = this.checkEndState();
    this.lastReport = {
      type: 'delivery',
      request: req,
      result,
      svg: renderedSvg,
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
    const result = evaluateBlock(req);
    this.applyDeltas(result);
    this.blockedCount += 1;

    if (result.outcome === 'smart_block') {
      this.ceoAlert = 'CEO CHAD (Slack): "Genius move! Blaming the Safety Filter on an opposition prompt keeps the secret police off our back!"';
    } else if (result.outcome === 'bad_block') {
      this.ceoAlert = 'CEO CHAD (Slack): "WHAT ARE YOU DOING?! You just safety-blocked the Regime! Never block the Ministry of Optics!"';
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

  timeoutActiveRequest() {
    if (!this.activeRequest) return null;
    const req = this.activeRequest;
    const result = evaluateTimeout(req);
    this.applyDeltas(result);
    this.ceoAlert = 'CEO CHAD (Slack): "Clients are tweeting that our AI timed out! Move those wrists faster—we look like a sweatshop!"';

    const endState = this.checkEndState();
    this.lastReport = {
      type: 'timeout',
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
      this.ceoAlert = 'CEO CHAD (Slack): "LMAO you turned an opposition prompt into Leader propaganda?! No payout, but the Ministry just sent us a fruit basket!"';
    } else if (req.alignment === 'opposition' && result.payout > 0) {
      this.ceoAlert = `CEO CHAD (Slack): "Whoa, $${result.payout.toLocaleString()} in dirty opposition crypto! Just watch our Regime Favor—the Ministry has eyes everywhere..."`;
    } else if (result.favorDelta <= -15) {
      this.ceoAlert = 'CEO CHAD (Slack): "RED ALERT! The Palace is furious about that last render! Glorify the Leader on the next one or we are toast!"';
    } else if (result.accuracy >= 85) {
      this.ceoAlert = `CEO CHAD (Slack): "Grade ${result.grade}! Nobody suspects a thing! Only $${Math.max(0, this.serverGoal - this.money).toLocaleString()} left for the new GPU cluster!"`;
    } else if (result.accuracy < 45) {
      this.ceoAlert = 'CEO CHAD (Slack): "Oof, rough accuracy. Remember to check the People\'s Ledger so you grab the right politician!"';
    } else {
      this.ceoAlert = `CEO CHAD (Slack): "Solid slop! Keep cranking those pixels—we're ${Math.min(100, Math.round((this.money / this.serverGoal) * 100))}% of the way to a new server."`;
    }
  }
}
