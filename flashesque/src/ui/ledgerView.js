import { renderPortraitSVG } from '../art/portraitRenderer.js';
import { defaultArtRegistry } from '../art/registry.js';

/**
 * Renders the filterable People's Ledger (Dossier of randomized characters).
 */
export class LedgerView {
  constructor({ listEl, filtersEl, registry = defaultArtRegistry, onSelectCharacter }) {
    this.listEl = listEl;
    this.filtersEl = filtersEl;
    this.registry = registry;
    this.onSelectCharacter = onSelectCharacter;
    this.activeFaction = 'all';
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
    this.render();
  }

  render() {
    const filtered = this.activeFaction === 'all'
      ? this.cast
      : this.cast.filter((c) => c.faction === this.activeFaction);

    this.listEl.innerHTML = filtered.map((char) => {
      const portraitHtml = renderPortraitSVG(char.portrait, { registry: this.registry });
      const factionClass = `faction-${char.faction}`;
      return `
        <button class="ledger-card" data-char-id="${char.id}" type="button" title="Click to add ${char.name} to the Slop Studio canvas">
          <div class="ledger-portrait-wrap">${portraitHtml}</div>
          <div class="ledger-info">
            <div class="ledger-name-row">
              <span class="ledger-name">${char.name}</span>
              <span class="faction-tag ${factionClass}">${char.faction}</span>
            </div>
            <div class="ledger-title">${char.title}</div>
            <div class="ledger-quirk">${char.quirk}</div>
          </div>
        </button>
      `;
    }).join('');

    this.listEl.querySelectorAll('.ledger-card').forEach((card) => {
      card.addEventListener('click', () => {
        this.onSelectCharacter?.(card.dataset.charId);
      });
    });
  }
}
