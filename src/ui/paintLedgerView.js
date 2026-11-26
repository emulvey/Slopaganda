import { renderPortraitSVG } from '../art/portraitRenderer.js';
import { defaultArtRegistry } from '../art/registry.js';
import { getCharacterSignatureColors } from '../core/paintingAnalyzer.js';

/**
 * People's Ledger for Slopaganda Atelier.
 * Clicking a card pins that figure to the Easel Reference Clip; clicking any
 * of their 4 signature swatch dots immediately loads that paint color!
 */
export class PaintLedgerView {
  constructor({
    listEl,
    filtersEl,
    registry = defaultArtRegistry,
    onPinCharacter = () => {},
    onPickSwatch = () => {},
  }) {
    this.listEl = listEl;
    this.filtersEl = filtersEl;
    this.registry = registry;
    this.onPinCharacter = onPinCharacter;
    this.onPickSwatch = onPickSwatch;

    this.activeFaction = 'all';
    this.pinnedCharId = null;
    this.cast = [];

    this.filtersEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.pill');
      if (!btn) return;
      this.activeFaction = btn.dataset.faction;
      this.filtersEl.querySelectorAll('.pill').forEach((p) => {
        p.classList.toggle('active', p === btn);
      });
      this.render();
    });
  }

  setCast(cast) {
    this.cast = cast || [];
    this.pinnedCharId = this.cast[0]?.id || null;
    this.render();
  }

  setPinned(charId) {
    this.pinnedCharId = charId;
    this.listEl.querySelectorAll('.ledger-card').forEach((card) => {
      card.classList.toggle('pinned', card.dataset.charId === charId);
    });
  }

  render() {
    const filtered = this.activeFaction === 'all'
      ? this.cast
      : this.cast.filter((c) => c.faction === this.activeFaction);

    this.listEl.innerHTML = filtered.map((char) => {
      const portraitHtml = renderPortraitSVG(char.portrait, { registry: this.registry });
      const sig = getCharacterSignatureColors(char, this.registry);
      const swatchDots = sig.list.map((s) => `
        <button class="mini-swatch" data-hex="${s.hex}" type="button"
          style="background:${s.hex}" title="Load ${char.name}'s ${s.role} color (${s.hex})"></button>
      `).join('');

      return `
        <div class="ledger-card ${char.id === this.pinnedCharId ? 'pinned' : ''}" data-char-id="${char.id}" role="button" tabindex="0">
          <div class="ledger-portrait-wrap">${portraitHtml}</div>
          <div class="ledger-info">
            <div class="ledger-name-row">
              <span class="ledger-name">${char.name}</span>
              <span class="faction-tag faction-${char.faction}">${char.faction}</span>
            </div>
            <div class="ledger-title">${char.title}</div>
            <div class="char-swatch-row" title="Click any dot to load this figure's paint color">
              ${swatchDots}
            </div>
          </div>
        </div>
      `;
    }).join('');

    this.listEl.querySelectorAll('.ledger-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        const swatch = e.target.closest('.mini-swatch');
        if (swatch) {
          e.stopPropagation();
          this.onPickSwatch(swatch.dataset.hex);
          return;
        }
        const charId = card.dataset.charId;
        this.setPinned(charId);
        this.onPinCharacter(charId);
      });
    });
  }
}
