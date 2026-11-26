# SLOPAGANDA ATELIER (Freeform Painting Edition)

A Passpartout-inspired satirical painting game where you pretend to be a broken AI image generator producing hand-painted "slopaganda" for a corrupt fictional regime while trying to earn enough money to replace your fried GPU cluster.

> **Banked Flashesque Version**: The original drag-and-drop cartoon stamp compositor is banked intact inside [`flashesque/`](./flashesque/) and is directly playable at `http://127.0.0.1:4173/flashesque/` when running the server!

## Quick Start

Zero dependencies required!

```bash
npm start
```

- **Atelier Freeform Painting Edition**: [http://127.0.0.1:4173](http://127.0.0.1:4173)
- **Flashesque Stamp Edition**: [http://127.0.0.1:4173/flashesque/](http://127.0.0.1:4173/flashesque/)

Run tests for both editions:

```bash
npm run test:all
```

## Key Features (Atelier Edition)

- **Passpartout-Style Freeform Easel**: Paint freely with Round Acrylic Brush (`B`), Flat Chisel Poster Brush (`F`), Spray Airbrush (`S`), Comic Ink Pen (`P`), Flood Fill Bucket (`G`), Eyedropper (`I`), Eraser (`E`), adjustable size (`[` / `]`) & opacity, and 32-step Undo/Redo (`Ctrl+Z` / `Ctrl+Y`).
- **Generous Non-Timeout Timer**: Commissions **never time out**—take as long as you want to paint your masterpiece! Finishing within the generous par window (90s–120s) earns up to a **+25% GPU Speed Bonus**, while slower artisanal paintings gently reduce speed bonus without ever interrupting your brushstroke.
- **Live Pixel & Likeness Scoring**: Evaluates your actual painted canvas on character palette likeness (matching the generated portrait's skin, hair, and outfit colors), backdrop color atmosphere, requested prop/detail accents, brushwork craft/coverage, and Regime Optics—plus Passpartout-style art critic reviews!
- **People's Ledger with Clickable Swatches & Optional Trace Ghost**: All 10 figures are randomized each run from modular cartoon parts (`src/art/registry.js`). Click any character to pin their portrait to the easel reference clip, grab their signature paint colors in one click, or toggle a faint non-exported Trace Ghost guide.
- **Opposition Slopaganda Traps & Exhibition Wall**: High-paying underground commissions tempt you at the expense of Regime Favor. Fulfill them for risky cash, reject them with **Safety Block**, or hijack them into a golden Supreme Leader tribute for bonus Regime Favor. Every painting is framed in gold in your downloadable PNG Gallery!
