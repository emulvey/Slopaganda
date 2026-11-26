import { defaultArtRegistry, renderArtAsset } from './registry.js';
import { renderPortraitMarkup, resolvePortraitContext } from './portraitRenderer.js';

export const SCENE_WIDTH = 640;
export const SCENE_HEIGHT = 420;

/**
 * Composes a complete Slopaganda Scene into an SVG string from a declarative
 * composition state:
 * {
 *   backgroundId: 'bg_golden_sunset',
 *   filterId: 'filter_ai_gloss',
 *   stampId: 'stamp_greatest_victory',
 *   items: [
 *     { uid, kind: 'character', characterId, poseId, expression, x, y, scale, flipX },
 *     { uid, kind: 'prop', propId, x, y, scale, flipX }
 *   ]
 * }
 */
export function renderSceneSVG(composition, castById, {
  registry = defaultArtRegistry,
  selectedUid = null,
  interactive = false,
  idPrefix = 'sc',
} = {}) {
  const bgAsset = registry.getAsset('backgrounds', composition.backgroundId)
    || registry.list('backgrounds')[0];
  const filterAsset = registry.getAsset('filters', composition.filterId)
    || registry.getAsset('filters', 'filter_none');
  const stampAsset = registry.getAsset('stamps', composition.stampId)
    || registry.getAsset('stamps', 'stamp_none');

  const itemsMarkup = (composition.items || []).map((item) => {
    const isSelected = interactive && item.uid === selectedUid;
    const scaleX = (item.scale ?? 1) * (item.flipX ? -1 : 1);
    const scaleY = item.scale ?? 1;
    const cursorStyle = interactive ? 'cursor: grab;' : '';

    if (item.kind === 'character') {
      const character = castById.get(item.characterId);
      if (!character) return '';
      const poseAsset = registry.getAsset('poses', item.poseId) || registry.list('poses')[0];
      const ctx = resolvePortraitContext(character.portrait, registry);
      const anchor = poseAsset?.headAnchor || { x: 110, y: 58, scale: 0.54, rotation: 0 };

      // Pose viewBox is 220x260, centered at (110, 140)
      const poseBody = renderArtAsset(poseAsset, ctx);
      const headMarkup = renderPortraitMarkup(character.portrait, {
        registry,
        mode: 'head',
        expression: item.expression || 'default',
      });

      const selectionRing = isSelected
        ? `<rect x="-112" y="-142" width="224" height="264" rx="14" fill="none" stroke="#38bdf8" stroke-width="4" stroke-dasharray="10 6"/>`
        : '';

      return `
        <g class="scene-item scene-item-character" data-uid="${item.uid}"
           transform="translate(${item.x} ${item.y}) scale(${scaleX} ${scaleY})" style="${cursorStyle}">
          <g transform="translate(-110 -140)">
            ${poseBody}
            <g transform="translate(${anchor.x} ${anchor.y}) rotate(${anchor.rotation || 0}) scale(${anchor.scale || 0.54}) translate(-100 -96)">
              ${headMarkup}
            </g>
          </g>
          ${selectionRing}
        </g>
      `;
    }

    if (item.kind === 'prop') {
      const propAsset = registry.getAsset('props', item.propId);
      if (!propAsset) return '';
      const selectionRing = isSelected
        ? `<rect x="-62" y="-62" width="124" height="124" rx="12" fill="none" stroke="#38bdf8" stroke-width="4" stroke-dasharray="9 6"/>`
        : '';

      return `
        <g class="scene-item scene-item-prop" data-uid="${item.uid}"
           transform="translate(${item.x} ${item.y}) scale(${scaleX} ${scaleY})" style="${cursorStyle}">
          ${renderArtAsset(propAsset, {})}
          ${selectionRing}
        </g>
      `;
    }

    return '';
  }).join('\n');

  const cssFilter = filterAsset?.cssFilter && filterAsset.cssFilter !== 'none'
    ? `style="filter: ${filterAsset.cssFilter};"`
    : '';

  // Namespace internal gradient IDs per rendered SVG so archive thumbnails don't clash
  const rawContent = `
    <g ${cssFilter}>
      <g class="scene-layer-bg">${renderArtAsset(bgAsset, {})}</g>
      <g class="scene-layer-items">${itemsMarkup}</g>
    </g>
    <g class="scene-layer-filter">${renderArtAsset(filterAsset, {})}</g>
    <g class="scene-layer-stamp">${renderArtAsset(stampAsset, {})}</g>
  `;

  const scopedContent = rawContent
    .replaceAll('id="g_', `id="${idPrefix}_g_`)
    .replaceAll('url(#g_', `url(#${idPrefix}_g_`)
    .replaceAll('id="f_', `id="${idPrefix}_f_`)
    .replaceAll('url(#f_', `url(#${idPrefix}_f_`);

  return `
    <svg class="slop-scene-svg" viewBox="0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      ${scopedContent}
    </svg>
  `;
}
