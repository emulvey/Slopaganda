import { CANVAS_PAPER_HEX, hexToRgb } from '../core/paintingAnalyzer.js';
import { sound } from '../core/audio.js';

/**
 * Passpartout-inspired Freeform Painting Canvas Engine
 * Supports smooth round acrylic brush, angled flat chisel brush, spray airbrush,
 * comic ink pen, scanline flood fill, eyedropper, eraser, 30-step undo/redo,
 * and live brush cursor preview.
 */
export class PaintCanvasController {
  constructor({
    canvasEl,
    wrapEl,
    cursorEl,
    onColorPicked = () => {},
    onStatsChange = () => {},
  }) {
    this.canvas = canvasEl;
    this.wrapEl = wrapEl;
    this.cursorEl = cursorEl;
    this.ctx = canvasEl.getContext('2d', { willReadFrequently: true });
    this.onColorPicked = onColorPicked;
    this.onStatsChange = onStatsChange;

    this.tool = 'round';
    this.color = '#1c1b29';
    this.size = 16;
    this.opacity = 1;

    this.isDrawing = false;
    this.lastPt = null;
    this.midPt = null;

    this.history = [];
    this.redoStack = [];
    this.maxHistory = 32;

    this.strokeCount = 0;
    this.brushesUsed = new Set();

    this.clearCanvas(false);
    this.bindEvents();
  }

  clearCanvas(recordHistory = true) {
    if (recordHistory) this.pushHistory();
    this.ctx.save();
    this.ctx.globalAlpha = 1;
    this.ctx.fillStyle = CANVAS_PAPER_HEX;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.restore();

    if (!recordHistory) {
      this.history = [];
      this.redoStack = [];
      this.strokeCount = 0;
      this.brushesUsed.clear();
      this.pushHistory();
    } else {
      this.strokeCount = 0;
    }
    this.onStatsChange(this.getStrokeStats());
  }

  setTool(tool) {
    this.tool = tool;
    this.updateCursorStyle();
  }

  setColor(hex) {
    this.color = hex;
    if (this.tool === 'eraser' || this.tool === 'eyedropper') {
      this.tool = 'round';
    }
    this.updateCursorStyle();
  }

  setSize(px) {
    this.size = Math.max(2, Math.min(64, Number(px) || 16));
    this.updateCursorStyle();
  }

  setOpacity(val) {
    this.opacity = Math.max(0.15, Math.min(1, Number(val) || 1));
  }

  getStrokeStats() {
    return {
      strokeCount: this.strokeCount,
      brushesUsed: Math.max(1, this.brushesUsed.size),
    };
  }

  getImageData() {
    return this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
  }

  toDataURL() {
    return this.canvas.toDataURL('image/png');
  }

  pushHistory() {
    const snap = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
    this.history.push(snap);
    if (this.history.length > this.maxHistory) {
      this.history.shift();
    }
    this.redoStack = [];
  }

  undo() {
    if (this.history.length <= 1) return;
    const current = this.history.pop();
    this.redoStack.push(current);
    const prev = this.history[this.history.length - 1];
    this.ctx.putImageData(prev, 0, 0);
    sound.click();
  }

  redo() {
    if (this.redoStack.length === 0) return;
    const next = this.redoStack.pop();
    this.history.push(next);
    this.ctx.putImageData(next, 0, 0);
    sound.click();
  }

  clientToCanvas(e) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * this.canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * this.canvas.height,
      localX: e.clientX - rect.left,
      localY: e.clientY - rect.top,
      scaleX: rect.width / this.canvas.width,
    };
  }

  updateCursorStyle(pt = null) {
    if (!this.cursorEl) return;
    if (this.tool === 'bucket' || this.tool === 'eyedropper') {
      this.cursorEl.classList.add('hidden');
      this.wrapEl.style.cursor = 'crosshair';
      return;
    }
    this.wrapEl.style.cursor = 'none';
    if (pt) {
      const displaySize = Math.max(6, this.size * pt.scaleX);
      this.cursorEl.style.width = `${displaySize}px`;
      this.cursorEl.style.height = `${displaySize}px`;
      this.cursorEl.style.left = `${pt.localX}px`;
      this.cursorEl.style.top = `${pt.localY}px`;
      this.cursorEl.style.background = this.tool === 'eraser'
        ? 'rgba(248, 244, 234, 0.5)'
        : `${this.color}44`;
      this.cursorEl.classList.remove('hidden');
    }
  }

  bindEvents() {
    this.wrapEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      const pt = this.clientToCanvas(e);
      this.wrapEl.setPointerCapture?.(e.pointerId);

      if (this.tool === 'eyedropper') {
        const px = this.ctx.getImageData(Math.floor(pt.x), Math.floor(pt.y), 1, 1).data;
        const hex = '#' + [px[0], px[1], px[2]].map((v) => v.toString(16).padStart(2, '0')).join('');
        this.setColor(hex);
        sound.click();
        this.onColorPicked(hex);
        return;
      }

      if (this.tool === 'bucket') {
        this.floodFill(Math.floor(pt.x), Math.floor(pt.y), this.color);
        this.strokeCount += 1;
        this.brushesUsed.add('bucket');
        this.pushHistory();
        sound.stamp();
        this.onStatsChange(this.getStrokeStats());
        return;
      }

      this.isDrawing = true;
      this.lastPt = pt;
      this.midPt = pt;
      this.brushesUsed.add(this.tool);
      this.drawDab(pt);
    });

    this.wrapEl.addEventListener('pointermove', (e) => {
      const pt = this.clientToCanvas(e);
      this.updateCursorStyle(pt);
      if (!this.isDrawing) return;
      this.drawSegment(this.lastPt, pt);
      this.lastPt = pt;
    });

    const finishStroke = () => {
      if (!this.isDrawing) return;
      this.isDrawing = false;
      this.lastPt = null;
      this.midPt = null;
      this.strokeCount += 1;
      this.pushHistory();
      this.onStatsChange(this.getStrokeStats());
    };

    this.wrapEl.addEventListener('pointerup', finishStroke);
    this.wrapEl.addEventListener('pointercancel', finishStroke);
    this.wrapEl.addEventListener('pointerleave', () => {
      this.cursorEl?.classList.add('hidden');
    });
  }

  drawDab(pt) {
    const ctx = this.ctx;
    ctx.save();
    const activeColor = this.tool === 'eraser' ? CANVAS_PAPER_HEX : this.color;
    ctx.globalAlpha = this.tool === 'eraser' ? 1 : this.opacity;

    if (this.tool === 'spray') {
      this.drawSprayAt(pt.x, pt.y, activeColor);
    } else if (this.tool === 'flat') {
      this.drawFlatStamp(pt.x, pt.y, activeColor);
    } else {
      const radius = this.tool === 'ink' ? Math.max(1.5, this.size * 0.25) : this.size * 0.5;
      ctx.fillStyle = activeColor;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawSegment(from, to) {
    const ctx = this.ctx;
    const activeColor = this.tool === 'eraser' ? CANVAS_PAPER_HEX : this.color;
    ctx.save();
    ctx.globalAlpha = this.tool === 'eraser' ? 1 : this.opacity;

    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.hypot(dx, dy);

    if (this.tool === 'spray') {
      const steps = Math.max(1, Math.ceil(dist / 4));
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        this.drawSprayAt(from.x + dx * t, from.y + dy * t, activeColor);
      }
      ctx.restore();
      return;
    }

    if (this.tool === 'flat') {
      const steps = Math.max(1, Math.ceil(dist / 2.2));
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        this.drawFlatStamp(from.x + dx * t, from.y + dy * t, activeColor);
      }
      ctx.restore();
      return;
    }

    // Smooth quadratic interpolation for round / ink / eraser
    const newMid = { x: (from.x + to.x) * 0.5, y: (from.y + to.y) * 0.5 };
    ctx.strokeStyle = activeColor;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = this.tool === 'ink' ? Math.max(2.5, this.size * 0.48) : this.size;

    ctx.beginPath();
    ctx.moveTo(this.midPt.x, this.midPt.y);
    ctx.quadraticCurveTo(from.x, from.y, newMid.x, newMid.y);
    ctx.stroke();

    this.midPt = newMid;
    ctx.restore();
  }

  drawFlatStamp(x, y, color) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.55); // Passpartout angled chisel brush feel!
    ctx.fillStyle = color;
    const w = Math.max(6, this.size * 1.15);
    const h = Math.max(3, this.size * 0.34);
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.restore();
  }

  drawSprayAt(x, y, color) {
    const ctx = this.ctx;
    const radius = Math.max(8, this.size * 0.85);
    const dots = Math.max(12, Math.round(this.size * 1.1));
    ctx.fillStyle = color;
    for (let i = 0; i < dots; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = radius * Math.sqrt(Math.random());
      const px = x + Math.cos(angle) * r;
      const py = y + Math.sin(angle) * r;
      ctx.fillRect(px, py, 2.2, 2.2);
    }
  }

  /**
   * Fast iterative scanline flood fill with slight anti-aliasing tolerance.
   */
  floodFill(startX, startY, fillHex) {
    const w = this.canvas.width;
    const h = this.canvas.height;
    if (startX < 0 || startX >= w || startY < 0 || startY >= h) return;

    const img = this.ctx.getImageData(0, 0, w, h);
    const data = img.data;
    const fillRgb = hexToRgb(fillHex);

    const startIdx = (startY * w + startX) * 4;
    const sr = data[startIdx];
    const sg = data[startIdx + 1];
    const sb = data[startIdx + 2];

    if (
      Math.abs(sr - fillRgb.r) < 6 &&
      Math.abs(sg - fillRgb.g) < 6 &&
      Math.abs(sb - fillRgb.b) < 6
    ) {
      return;
    }

    const tol = 34;
    const matchesStart = (idx) => (
      Math.abs(data[idx] - sr) <= tol &&
      Math.abs(data[idx + 1] - sg) <= tol &&
      Math.abs(data[idx + 2] - sb) <= tol
    );

    const visited = new Uint8Array(w * h);
    const stack = [startX, startY];

    while (stack.length > 0) {
      const y = stack.pop();
      let x = stack.pop();
      let pos = y * w + x;

      while (x >= 0 && !visited[pos] && matchesStart(pos * 4)) {
        x -= 1;
        pos -= 1;
      }
      x += 1;
      pos += 1;

      let spanAbove = false;
      let spanBelow = false;

      while (x < w && !visited[pos] && matchesStart(pos * 4)) {
        visited[pos] = 1;
        const p4 = pos * 4;
        data[p4] = fillRgb.r;
        data[p4 + 1] = fillRgb.g;
        data[p4 + 2] = fillRgb.b;
        data[p4 + 3] = 255;

        if (y > 0) {
          const upPos = pos - w;
          const upMatch = !visited[upPos] && matchesStart(upPos * 4);
          if (!spanAbove && upMatch) {
            stack.push(x, y - 1);
            spanAbove = true;
          } else if (spanAbove && !upMatch) {
            spanAbove = false;
          }
        }
        if (y < h - 1) {
          const dnPos = pos + w;
          const dnMatch = !visited[dnPos] && matchesStart(dnPos * 4);
          if (!spanBelow && dnMatch) {
            stack.push(x, y + 1);
            spanBelow = true;
          } else if (spanBelow && !dnMatch) {
            spanBelow = false;
          }
        }

        x += 1;
        pos += 1;
      }
    }

    this.ctx.putImageData(img, 0, 0);
  }
}
