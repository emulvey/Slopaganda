/**
 * Example Custom Art Pack Override
 * --------------------------------
 * Demonstrates how to replace any built-in cartoon SVG art object with
 * external PNG/SVG files or custom SVG renderers without modifying game logic.
 *
 * Usage:
 *   import { defaultArtRegistry } from '../registry.js';
 *   import { applyCustomArtOverrides } from './customPackExample.js';
 *   applyCustomArtOverrides(defaultArtRegistry);
 */

export function applyCustomArtOverrides(registry) {
  // Example 1: Replace a background with an external PNG/SVG image
  // registry.overrideAssetVisual('backgrounds', 'bg_golden_sunset', {
  //   src: 'assets/custom/golden_sunset.png',
  //   imageBounds: { x: 0, y: 0, width: 640, height: 420 },
  //   preserveAspectRatio: 'xMidYMid slice',
  // });

  // Example 2: Replace a character pose while keeping its head attachment point
  // registry.overrideAssetVisual('poses', 'pose_eagle_rider', {
  //   src: 'assets/custom/eagle_rider.svg',
  //   imageBounds: { x: 0, y: 0, width: 220, height: 260 },
  //   headAnchor: { x: 112, y: 58, scale: 0.56, rotation: 0 },
  // });

  // Example 3: Add a brand-new draggable prop
  // registry.registerAsset('props', {
  //   id: 'prop_golden_statue',
  //   label: 'Golden Statue',
  //   tags: ['heroic', 'wealth', 'gold', 'regime'],
  //   sentiment: 'heroic',
  //   src: 'assets/custom/golden_statue.png',
  //   imageBounds: { x: -60, y: -60, width: 120, height: 120 },
  // });

  return registry;
}
