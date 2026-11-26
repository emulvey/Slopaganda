import { renderSceneSVG, SCENE_WIDTH, SCENE_HEIGHT } from '../art/sceneRenderer.js';
import { defaultArtRegistry } from '../art/registry.js';
import { sound } from '../core/audio.js';

/**
 * Interactive Slop Studio Canvas Controller
 * Handles SVG rendering, pointer dragging, item selection, scaling,
 * flipping, layer ordering, pose/expression swaps, and crisp SVG snapshots.
 */
export class CanvasController {
  constructor({
    stageEl,
    inspectorEl,
    registry = defaultArtRegistry,
    getCastById,
    onChange = () => {},
  }) {
    this.stageEl = stageEl;
    this.inspectorEl = inspectorEl;
    this.registry = registry;
    this.getCastById = getCastById;
    this.onChange = onChange;

    this.composition = {
      backgroundId: 'bg_golden_sunset',
      filterId: 'filter_none',
      stampId: 'stamp_none',
      items: [],
    };
    this.selectedUid = null;
    this.uidCounter = 1;
    this.dragState = null;

    this.bindPointerEvents();
  }

  setComposition(comp) {
    this.composition = comp;
    this.selectedUid = comp.items.length ? comp.items[comp.items.length - 1].uid : null;
    this.render();
    this.onChange();
  }

  getSelectedItem() {
    return this.composition.items.find((i) => i.uid === this.selectedUid) || null;
  }

  setBackground(bgId) {
    this.composition.backgroundId = bgId;
    sound.click();
    this.render();
    this.onChange();
  }

  setFilter(filterId) {
    this.composition.filterId = filterId;
    sound.click();
    this.render();
    this.onChange();
  }

  setStamp(stampId) {
    this.composition.stampId = stampId;
    sound.stamp();
    this.render();
    this.onChange();
  }

  addCharacter(characterId, defaultPoseId = 'pose_muscular_hero') {
    // Smart placement so 1st, 2nd, 3rd characters don't completely overlap
    const charCount = this.composition.items.filter((i) => i.kind === 'character').length;
    const spots = [
      { x: 320, y: 255 },
      { x: 185, y: 262 },
      { x: 465, y: 262 },
    ];
    const spot = spots[charCount % spots.length];
    const uid = `item_${this.uidCounter++}`;

    // If same character already exists, select them instead of duplicating accidentally, unless user adds again?
    // Actually allow adding, or replace if already 4 chars
    const item = {
      uid,
      kind: 'character',
      characterId,
      poseId: defaultPoseId,
      expression: 'default',
      x: spot.x,
      y: spot.y,
      scale: 1,
      flipX: false,
    };
    this.composition.items.push(item);
    this.selectedUid = uid;
    sound.stamp();
    this.render();
    this.onChange();
    return item;
  }

  addProp(propId) {
    const propCount = this.composition.items.filter((i) => i.kind === 'prop').length;
    const spots = [
      { x: 495, y: 280 },
      { x: 140, y: 280 },
      { x: 500, y: 145 },
      { x: 145, y: 145 },
    ];
    const spot = spots[propCount % spots.length];
    const uid = `item_${this.uidCounter++}`;
    const item = {
      uid,
      kind: 'prop',
      propId,
      x: spot.x,
      y: spot.y,
      scale: 1,
      flipX: false,
    };
    this.composition.items.push(item);
    this.selectedUid = uid;
    sound.stamp();
    this.render();
    this.onChange();
    return item;
  }

  applyPoseToSelected(poseId) {
    const selected = this.getSelectedItem();
    if (selected && selected.kind === 'character') {
      selected.poseId = poseId;
      sound.click();
      this.render();
      this.onChange();
      return true;
    }
    // Otherwise apply to the most recently placed character if one exists
    const lastChar = [...this.composition.items].reverse().find((i) => i.kind === 'character');
    if (lastChar) {
      lastChar.poseId = poseId;
      this.selectedUid = lastChar.uid;
      sound.click();
      this.render();
      this.onChange();
      return true;
    }
    return false;
  }

  updateSelected(patch) {
    const selected = this.getSelectedItem();
    if (!selected) return;
    Object.assign(selected, patch);
    sound.click();
    this.render();
    this.onChange();
  }

  deleteSelected() {
    if (!this.selectedUid) return;
    this.composition.items = this.composition.items.filter((i) => i.uid !== this.selectedUid);
    this.selectedUid = this.composition.items.length
      ? this.composition.items[this.composition.items.length - 1].uid
      : null;
    sound.click();
    this.render();
    this.onChange();
  }

  moveLayer(direction) {
    const idx = this.composition.items.findIndex((i) => i.uid === this.selectedUid);
    if (idx === -1) return;
    const nextIdx = Math.max(0, Math.min(this.composition.items.length - 1, idx + direction));
    if (nextIdx === idx) return;
    const [item] = this.composition.items.splice(idx, 1);
    this.composition.items.splice(nextIdx, 0, item);
    sound.click();
    this.render();
  }

  exportCleanSVG(idPrefix = `snap_${Date.now()}`) {
    return renderSceneSVG(this.composition, this.getCastById(), {
      registry: this.registry,
      selectedUid: null,
      interactive: false,
      idPrefix,
    });
  }

  clientToSvgCoords(clientX, clientY) {
    const rect = this.stageEl.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * SCENE_WIDTH;
    const y = ((clientY - rect.top) / rect.height) * SCENE_HEIGHT;
    return { x, y };
  }

  bindPointerEvents() {
    this.stageEl.addEventListener('pointerdown', (e) => {
      const targetGroup = e.target.closest?.('.scene-item');
      if (!targetGroup) {
        if (this.selectedUid !== null) {
          this.selectedUid = null;
          this.render();
        }
        return;
      }
      const uid = targetGroup.dataset.uid;
      const item = this.composition.items.find((i) => i.uid === uid);
      if (!item) return;

      this.selectedUid = uid;
      const pt = this.clientToSvgCoords(e.clientX, e.clientY);
      this.dragState = {
        uid,
        offsetX: item.x - pt.x,
        offsetY: item.y - pt.y,
      };
      this.stageEl.setPointerCapture?.(e.pointerId);
      this.render();
    });

    this.stageEl.addEventListener('pointermove', (e) => {
      if (!this.dragState) return;
      const item = this.composition.items.find((i) => i.uid === this.dragState.uid);
      if (!item) return;
      const pt = this.clientToSvgCoords(e.clientX, e.clientY);
      item.x = Math.round(Math.max(20, Math.min(SCENE_WIDTH - 20, pt.x + this.dragState.offsetX)));
      item.y = Math.round(Math.max(20, Math.min(SCENE_HEIGHT - 20, pt.y + this.dragState.offsetY)));

      // Lightweight transform update during drag without full innerHTML churn
      const groupEl = this.stageEl.querySelector(`.scene-item[data-uid="${item.uid}"]`);
      if (groupEl) {
        const sx = (item.scale ?? 1) * (item.flipX ? -1 : 1);
        const sy = item.scale ?? 1;
        groupEl.setAttribute('transform', `translate(${item.x} ${item.y}) scale(${sx} ${sy})`);
      }
    });

    const endDrag = () => {
      this.dragState = null;
    };
    this.stageEl.addEventListener('pointerup', endDrag);
    this.stageEl.addEventListener('pointercancel', endDrag);
  }

  renderInspector() {
    const item = this.getSelectedItem();
    if (!item) {
      this.inspectorEl.innerHTML = `<span class="inspector-empty">Click a figure in the People's Ledger or a Prop on the right, then drag items around the canvas!</span>`;
      return;
    }

    const castById = this.getCastById();
    if (item.kind === 'character') {
      const char = castById.get(item.characterId);
      const poses = this.registry.list('poses');
      const poseOptions = poses
        .map((p) => `<option value="${p.id}" ${p.id === item.poseId ? 'selected' : ''}>${p.label}</option>`)
        .join('');
      const exprs = [
        ['default', 'Default Face'],
        ['heroic', 'Heroic Grin'],
        ['panicked', 'Panicked Tears'],
        ['angry', 'Furious Rage'],
        ['clown', 'Clown Makeup'],
      ]
        .map(([val, lbl]) => `<option value="${val}" ${val === item.expression ? 'selected' : ''}>${lbl}</option>`)
        .join('');

      this.inspectorEl.innerHTML = `
        <div class="inspector-group">
          <span class="inspector-title">${char?.name || 'Figure'}</span>
          <select id="insp-pose" class="inspector-select" title="Change Pose">${poseOptions}</select>
          <select id="insp-expr" class="inspector-select" title="Change Expression">${exprs}</select>
        </div>
        <div class="inspector-group">
          <button id="insp-sm" class="btn btn-ghost btn-sm" type="button" title="Shrink">-</button>
          <button id="insp-lg" class="btn btn-ghost btn-sm" type="button" title="Grow">+</button>
          <button id="insp-flip" class="btn btn-ghost btn-sm" type="button">Flip</button>
          <button id="insp-fwd" class="btn btn-ghost btn-sm" type="button" title="Bring Forward">↑</button>
          <button id="insp-del" class="btn btn-danger btn-sm" type="button">✕</button>
        </div>
      `;

      this.inspectorEl.querySelector('#insp-pose').addEventListener('change', (e) => {
        this.updateSelected({ poseId: e.target.value });
      });
      this.inspectorEl.querySelector('#insp-expr').addEventListener('change', (e) => {
        this.updateSelected({ expression: e.target.value });
      });
    } else {
      const prop = this.registry.getAsset('props', item.propId);
      this.inspectorEl.innerHTML = `
        <div class="inspector-group">
          <span class="inspector-title">Prop: ${prop?.label || item.propId}</span>
        </div>
        <div class="inspector-group">
          <button id="insp-sm" class="btn btn-ghost btn-sm" type="button" title="Shrink">-</button>
          <button id="insp-lg" class="btn btn-ghost btn-sm" type="button" title="Grow">+</button>
          <button id="insp-flip" class="btn btn-ghost btn-sm" type="button">Flip</button>
          <button id="insp-fwd" class="btn btn-ghost btn-sm" type="button" title="Bring Forward">↑</button>
          <button id="insp-del" class="btn btn-danger btn-sm" type="button">✕</button>
        </div>
      `;
    }

    this.inspectorEl.querySelector('#insp-sm').addEventListener('click', () => {
      this.updateSelected({ scale: Math.max(0.45, Number(((item.scale ?? 1) - 0.14).toFixed(2))) });
    });
    this.inspectorEl.querySelector('#insp-lg').addEventListener('click', () => {
      this.updateSelected({ scale: Math.min(1.85, Number(((item.scale ?? 1) + 0.14).toFixed(2))) });
    });
    this.inspectorEl.querySelector('#insp-flip').addEventListener('click', () => {
      this.updateSelected({ flipX: !item.flipX });
    });
    this.inspectorEl.querySelector('#insp-fwd').addEventListener('click', () => {
      this.moveLayer(1);
    });
    this.inspectorEl.querySelector('#insp-del').addEventListener('click', () => {
      this.deleteSelected();
    });
  }

  render() {
    this.stageEl.innerHTML = renderSceneSVG(this.composition, this.getCastById(), {
      registry: this.registry,
      selectedUid: this.selectedUid,
      interactive: true,
      idPrefix: 'live',
    });
    this.renderInspector();
  }
}
