/**
 * Modular Art Registry
 * --------------------
 * Central registry for all swappable art objects in Slopaganda:
 *   - Portrait parts (headShapes, ears, hair, eyebrows, eyes, noses, mouths, facialHair, accessories, outfits)
 *   - Scene backgrounds (backgrounds)
 *   - Character poses / bodies (poses)
 *   - Draggable props / slop stickers (props)
 *   - Visual style filters (filters)
 *   - Propaganda headline stamps (stamps)
 *   - Color palettes (palettes)
 *
 * Every art asset supports EITHER:
 *   1. `render(ctx)` -> inline SVG markup string (vector cartoon parts)
 *   2. `src` -> URL/path to an external PNG, WebP, or SVG image file
 *
 * This allows swapping individual assets or replacing an entire Art Pack
 * without modifying any game logic or UI code.
 */

export const ART_CATEGORIES = [
  'headShapes',
  'ears',
  'hair',
  'eyebrows',
  'eyes',
  'noses',
  'mouths',
  'facialHair',
  'accessories',
  'outfits',
  'backgrounds',
  'poses',
  'props',
  'filters',
  'stamps',
];

function escapeAttr(val) {
  return String(val ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

/**
 * Renders any registered ArtAsset into an SVG fragment.
 * Works identically whether the asset is a procedural SVG renderer
 * or an external raster/SVG image (`asset.src`).
 */
export function renderArtAsset(asset, ctx = {}) {
  if (!asset) return '';
  if (asset.src) {
    const box = asset.imageBounds || { x: 0, y: 0, width: 200, height: 200 };
    const preserve = asset.preserveAspectRatio || 'xMidYMid meet';
    return `<image href="${escapeAttr(asset.src)}" x="${box.x}" y="${box.y}" width="${box.width}" height="${box.height}" preserveAspectRatio="${preserve}" />`;
  }
  if (typeof asset.render === 'function') {
    return asset.render(ctx) || '';
  }
  if (typeof asset.svg === 'string') {
    return asset.svg;
  }
  return '';
}

export class ArtRegistry {
  constructor() {
    this.packMeta = { id: 'empty', name: 'Empty Registry', version: '0.0.0' };
    this.palettes = {};
    this.categories = new Map();
    for (const cat of ART_CATEGORIES) {
      this.categories.set(cat, new Map());
    }
  }

  /**
   * Loads a complete Art Pack, optionally clearing previous entries.
   */
  loadArtPack(pack, { clear = true } = {}) {
    if (!pack || typeof pack !== 'object') {
      throw new Error('ArtPack must be a valid object.');
    }
    if (clear) {
      for (const map of this.categories.values()) {
        map.clear();
      }
      this.palettes = {};
    }

    if (pack.meta) {
      this.packMeta = { ...this.packMeta, ...pack.meta };
    }
    if (pack.palettes) {
      this.palettes = { ...this.palettes, ...pack.palettes };
    }

    for (const cat of ART_CATEGORIES) {
      const items = pack[cat];
      if (Array.isArray(items)) {
        for (const item of items) {
          this.registerAsset(cat, item);
        }
      }
    }
    return this;
  }

  /**
   * Registers or overrides a single art object in a category.
   */
  registerAsset(category, asset) {
    if (!this.categories.has(category)) {
      this.categories.set(category, new Map());
    }
    if (!asset || !asset.id) {
      throw new Error(`Asset in category "${category}" must have an "id".`);
    }
    const normalized = {
      tags: [],
      sentiment: 'neutral',
      ...asset,
      category,
    };
    this.categories.get(category).set(asset.id, normalized);
    return normalized;
  }

  /**
   * Convenience helper to swap an existing asset's visual implementation
   * (e.g., replacing an inline cartoon SVG with a custom PNG/SVG file)
   * while preserving its metadata like tags, sentiment, and anchors.
   */
  overrideAssetVisual(category, id, visualPatch) {
    const existing = this.getAsset(category, id);
    if (!existing) {
      return this.registerAsset(category, { id, label: id, ...visualPatch });
    }
    const merged = { ...existing, ...visualPatch };
    if (visualPatch.src) {
      delete merged.render;
      delete merged.svg;
    }
    this.categories.get(category).set(id, merged);
    return merged;
  }

  getAsset(category, id) {
    return this.categories.get(category)?.get(id) ?? null;
  }

  list(category) {
    return Array.from(this.categories.get(category)?.values() ?? []);
  }

  findByTag(category, tag) {
    return this.list(category).filter((item) => item.tags?.includes(tag));
  }

  findBySentiment(category, sentiment) {
    return this.list(category).filter((item) => item.sentiment === sentiment);
  }

  getPalette(name) {
    return this.palettes[name] ?? [];
  }
}

export const defaultArtRegistry = new ArtRegistry();
