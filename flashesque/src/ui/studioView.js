import { defaultArtRegistry, renderArtAsset } from '../art/registry.js';

/**
 * Modular Asset Palette View (Right Panel)
 * Dynamically renders live thumbnails directly from ArtRegistry, so swapping
 * any art pack or asset automatically updates the palette UI.
 */
export class StudioPaletteView {
  constructor({ tabsEl, gridEl, registry = defaultArtRegistry, onPickAsset }) {
    this.tabsEl = tabsEl;
    this.gridEl = gridEl;
    this.registry = registry;
    this.onPickAsset = onPickAsset;
    this.activeTab = 'backgrounds';
    this.activeState = {
      backgroundId: null,
      poseId: null,
      filterId: null,
      stampId: null,
    };

    this.tabsEl.addEventListener('click', (e) => {
      const tabBtn = e.target.closest('.ptab');
      if (!tabBtn) return;
      this.activeTab = tabBtn.dataset.tab;
      this.tabsEl.querySelectorAll('.ptab').forEach((b) => {
        b.classList.toggle('active', b === tabBtn);
      });
      this.render();
    });
  }

  setActiveState(state) {
    this.activeState = { ...this.activeState, ...state };
    this.render();
  }

  renderThumbnail(category, asset, idx) {
    const sampleCtx = {
      skin: { base: '#f7cca8', shadow: '#dba279', blush: '#ec968b' },
      hairColor: { base: '#222230', highlight: '#43435c' },
      suit: { primary: '#223254', secondary: '#17223a', accent: '#d9383a' },
    };

    let raw = renderArtAsset(asset, sampleCtx);
    raw = raw
      .replaceAll('id="g_', `id="th_${idx}_g_`)
      .replaceAll('url(#g_', `url(#th_${idx}_g_`)
      .replaceAll('id="f_', `id="th_${idx}_f_`)
      .replaceAll('url(#f_', `url(#th_${idx}_f_`);

    if (category === 'backgrounds') {
      return `<svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg">${raw}</svg>`;
    }
    if (category === 'poses') {
      return `<svg viewBox="0 0 220 260" xmlns="http://www.w3.org/2000/svg"><rect width="220" height="260" fill="#1e293b"/>${raw}</svg>`;
    }
    if (category === 'props') {
      return `<svg viewBox="-65 -65 130 130" xmlns="http://www.w3.org/2000/svg"><rect x="-65" y="-65" width="130" height="130" fill="#1e293b"/>${raw}</svg>`;
    }
    if (category === 'filters') {
      const styleAttr = asset.cssFilter && asset.cssFilter !== 'none' ? `style="filter:${asset.cssFilter}"` : '';
      return `
        <svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg">
          <g ${styleAttr}>
            <rect width="640" height="420" fill="#3b82f6"/>
            <circle cx="320" cy="210" r="110" fill="#facc15"/>
            <rect x="0" y="290" width="640" height="130" fill="#1e293b"/>
          </g>
          ${raw}
        </svg>
      `;
    }
    if (category === 'stamps') {
      return `
        <svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="420" fill="#1e293b"/>
          ${raw || '<text x="320" y="220" text-anchor="middle" font-size="38" fill="#64748b" font-family="sans-serif">NONE</text>'}
        </svg>
      `;
    }
    return '';
  }

  render() {
    const items = this.registry.list(this.activeTab);
    this.gridEl.innerHTML = items.map((asset, idx) => {
      const isSelected = (
        (this.activeTab === 'backgrounds' && asset.id === this.activeState.backgroundId) ||
        (this.activeTab === 'poses' && asset.id === this.activeState.poseId) ||
        (this.activeTab === 'filters' && asset.id === this.activeState.filterId) ||
        (this.activeTab === 'stamps' && asset.id === this.activeState.stampId)
      );
      const sentClass = `sent-${asset.sentiment || 'neutral'}`;
      const sentTitle = asset.sentiment === 'heroic'
        ? 'Heroic / Flattering vibe'
        : asset.sentiment === 'humiliating'
          ? 'Smear / Humiliating vibe'
          : 'Neutral vibe';

      return `
        <button class="asset-card ${isSelected ? 'selected' : ''}" data-asset-id="${asset.id}" type="button">
          <span class="sentiment-dot ${sentClass}" title="${sentTitle}"></span>
          <div class="asset-thumb">${this.renderThumbnail(this.activeTab, asset, idx)}</div>
          <span class="asset-label">${asset.label}</span>
        </button>
      `;
    }).join('');

    this.gridEl.querySelectorAll('.asset-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.onPickAsset?.(this.activeTab, btn.dataset.assetId);
      });
    });
  }
}
