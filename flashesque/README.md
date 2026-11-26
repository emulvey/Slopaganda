# SLOPAGANDA

A satirical browser game where you pretend to be a broken AI image generator producing "slopaganda" for a corrupt fictional regime while trying to earn enough money to buy a replacement GPU server—without angering the Supreme Leader or getting exposed as a human.

## Quick Start

Zero dependencies required! Run with Node (v18+):

```bash
npm start
```

Then open [http://127.0.0.1:4173](http://127.0.0.1:4173) in your browser. (You can also serve the folder with `python3 -m http.server 4173`.)

Run automated core logic tests:

```bash
npm test
```

## Core Features

- **Randomized Cast & Nation Every Run**: Each launch procedurally generates a fictional nation, ruling/opposition parties, state media, and 10 distinct cartoon characters (Supreme Leader, Ruling Ministers, Opposition Politicians, Foreign Nation Heads, and Media Figures) built from matching modular cartoon parts.
- **People's Ledger**: Filterable dossier with portraits, titles, factions, and quirks—prompts often refer to targets by title or role, so checking the ledger matters!
- **Interactive Slop Studio**: Assemble scenes from modular backdrops, character poses (with automatic cartoon head-mounting and expression overrides), draggable/scalable props, AI filters, and propaganda banners.
- **Opposition Slopaganda Dilemma**: Underground opposition prompts pay extra cash to humiliate the Leader or boost rivals—fulfill them for risky money, block them with a fake Content Safety Policy error, or sabotage them into pro-regime propaganda!
- **Slop Archive**: Every delivered creation is archived and downloadable as an SVG.

## Swapping Modular Art Objects

All art objects live behind `src/art/registry.js` (`ArtRegistry`) and `src/art/packs/cartoonPack/`.
Every asset supports **either** inline SVG (`render(ctx)`) **or** external raster/SVG files (`src: 'assets/...'`):

```js
import { defaultArtRegistry } from './src/art/registry.js';

// Swap a single background with a custom PNG/SVG
defaultArtRegistry.overrideAssetVisual('backgrounds', 'bg_golden_sunset', {
  src: 'assets/custom/golden_sunset.png',
  imageBounds: { x: 0, y: 0, width: 640, height: 420 },
  preserveAspectRatio: 'xMidYMid slice',
});

// Or replace the entire art pack at once
defaultArtRegistry.loadArtPack(myCustomArtPack);
```

See `src/art/packs/customPackExample.js` for a complete drop-in override template.
