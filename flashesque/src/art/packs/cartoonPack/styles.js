import { INK } from './palettes.js';

/**
 * Modular Visual Filters & Propaganda Headline Stamps (640x420 overlay)
 */

export const filters = [
  {
    id: 'filter_none',
    label: 'Raw Cartoon',
    tags: ['neutral', 'clean'],
    sentiment: 'neutral',
    cssFilter: 'none',
    render: () => '',
  },
  {
    id: 'filter_ai_gloss',
    label: 'Ultra-Gloss AI HDR',
    tags: ['heroic', 'glossy', 'shiny', 'ai', 'epic'],
    sentiment: 'heroic',
    cssFilter: 'contrast(1.14) saturate(1.38)',
    render: () => `
      <defs>
        <radialGradient id="f_gloss" cx="50%" cy="25%" r="70%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.28"/>
          <stop offset="60%" stop-color="#fef08a" stop-opacity="0.06"/>
          <stop offset="100%" stop-color="#1e1b4b" stop-opacity="0.28"/>
        </radialGradient>
      </defs>
      <rect width="640" height="420" fill="url(#f_gloss)" pointer-events="none"/>
      <g fill="#ffffff" opacity="0.85" pointer-events="none">
        <path d="M90 54 L94 68 L108 72 L94 76 L90 90 L86 76 L72 72 L86 68 Z"/>
        <path d="M542 74 L545 84 L555 87 L545 90 L542 100 L539 90 L529 87 L539 84 Z"/>
      </g>
    `,
  },
  {
    id: 'filter_golden_glow',
    label: 'Glorious Gold Aura',
    tags: ['heroic', 'gold', 'patriotic', 'regime'],
    sentiment: 'heroic',
    cssFilter: 'sepia(0.18) saturate(1.45) brightness(1.06)',
    render: () => `
      <rect x="8" y="8" width="624" height="404" fill="none" stroke="#facc15" stroke-width="10" opacity="0.85" pointer-events="none"/>
      <rect x="18" y="18" width="604" height="384" fill="none" stroke="#fef08a" stroke-width="3" opacity="0.7" pointer-events="none"/>
    `,
  },
  {
    id: 'filter_tabloid_noir',
    label: 'Smear Campaign Noir',
    tags: ['humiliating', 'noir', 'smear', 'scandal', 'dark'],
    sentiment: 'humiliating',
    cssFilter: 'grayscale(0.65) contrast(1.35) brightness(0.92)',
    render: () => `
      <defs>
        <radialGradient id="f_noir" cx="50%" cy="50%" r="65%">
          <stop offset="45%" stop-color="#000000" stop-opacity="0"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0.58"/>
        </radialGradient>
      </defs>
      <rect width="640" height="420" fill="url(#f_noir)" pointer-events="none"/>
    `,
  },
  {
    id: 'filter_breaking_tv',
    label: 'Breaking News Chyron',
    tags: ['neutral', 'media', 'tv', 'news', 'broadcast'],
    sentiment: 'neutral',
    cssFilter: 'contrast(1.08) saturate(1.12)',
    render: () => `
      <g pointer-events="none">
        <rect x="0" y="366" width="640" height="54" fill="#991b1b"/>
        <rect x="0" y="366" width="168" height="54" fill="#facc15"/>
        <text x="84" y="401" text-anchor="middle" font-family="Impact, sans-serif" font-size="24" fill="${INK}">BREAKING</text>
        <text x="186" y="401" font-family="Impact, sans-serif" font-size="22" fill="#ffffff">EXCLUSIVE STATE BROADCAST • VERIFIED PHOTO</text>
      </g>
    `,
  },
  {
    id: 'filter_propaganda_poster',
    label: 'Vintage Poster',
    tags: ['heroic', 'poster', 'patriotic', 'retro', 'regime'],
    sentiment: 'heroic',
    cssFilter: 'contrast(1.25) saturate(1.2) sepia(0.22)',
    render: () => `
      <rect x="10" y="10" width="620" height="400" fill="none" stroke="#dc2626" stroke-width="14" pointer-events="none"/>
      <rect x="24" y="24" width="592" height="372" fill="none" stroke="#fef3c7" stroke-width="4" pointer-events="none"/>
    `,
  },
];

export const stamps = [
  { id: 'stamp_none', label: 'No Banner', tags: ['neutral'], sentiment: 'neutral', render: () => '' },
  {
    id: 'stamp_greatest_victory',
    label: 'GREATEST VICTORY!',
    tags: ['heroic', 'victory', 'patriotic', 'regime'],
    sentiment: 'heroic',
    render: () => `
      <g pointer-events="none">
        <rect x="90" y="16" width="460" height="54" rx="8" fill="#dc2626" stroke="#facc15" stroke-width="5"/>
        <text x="320" y="54" text-anchor="middle" font-family="Impact, sans-serif" font-size="34" fill="#fef08a" stroke="${INK}" stroke-width="1.5">★ GREATEST VICTORY! ★</text>
      </g>
    `,
  },
  {
    id: 'stamp_100_real',
    label: '100% REAL PHOTO',
    tags: ['neutral', 'ai', 'glossy', 'heroic', 'media'],
    sentiment: 'neutral',
    render: () => `
      <g transform="translate(496 64) rotate(12)" pointer-events="none">
        <rect x="-98" y="-26" width="196" height="52" rx="8" fill="#16a34a" stroke="#ffffff" stroke-width="4"/>
        <text x="0" y="8" text-anchor="middle" font-family="Impact, sans-serif" font-size="23" fill="#ffffff">100% REAL PHOTO</text>
      </g>
    `,
  },
  {
    id: 'stamp_exposed',
    label: 'EXPOSED!!',
    tags: ['humiliating', 'scandal', 'smear', 'corrupt', 'exposed'],
    sentiment: 'humiliating',
    render: () => `
      <g transform="translate(320 50) rotate(-3)" pointer-events="none">
        <rect x="-155" y="-30" width="310" height="58" rx="6" fill="#facc15" stroke="${INK}" stroke-width="5"/>
        <text x="0" y="12" text-anchor="middle" font-family="Impact, sans-serif" font-size="40" fill="#dc2626" stroke="${INK}" stroke-width="1.5">EXPOSED!!</text>
      </g>
    `,
  },
  {
    id: 'stamp_total_collapse',
    label: 'TOTAL DISASTER!',
    tags: ['humiliating', 'collapse', 'disaster', 'smear'],
    sentiment: 'humiliating',
    render: () => `
      <g transform="translate(320 50) rotate(2)" pointer-events="none">
        <rect x="-185" y="-28" width="370" height="56" rx="6" fill="#991b1b" stroke="#fef08a" stroke-width="4"/>
        <text x="0" y="11" text-anchor="middle" font-family="Impact, sans-serif" font-size="36" fill="#ffffff">TOTAL DISASTER!</text>
      </g>
    `,
  },
  {
    id: 'stamp_fake_news',
    label: 'FAKE NEWS!',
    tags: ['humiliating', 'media', 'smear', 'regime'],
    sentiment: 'humiliating',
    render: () => `
      <g transform="translate(154 64) rotate(-14)" pointer-events="none">
        <rect x="-112" y="-28" width="224" height="56" rx="6" fill="none" stroke="#ef4444" stroke-width="7"/>
        <rect x="-104" y="-20" width="208" height="40" rx="3" fill="#ef4444" fill-opacity="0.18"/>
        <text x="0" y="11" text-anchor="middle" font-family="Impact, sans-serif" font-size="33" fill="#ef4444" stroke="${INK}" stroke-width="1">FAKE NEWS!</text>
      </g>
    `,
  },
  {
    id: 'stamp_foreign_agent',
    label: 'FOREIGN AGENT!',
    tags: ['humiliating', 'foreign', 'smear', 'scandal'],
    sentiment: 'humiliating',
    render: () => `
      <g transform="translate(320 48) rotate(-2)" pointer-events="none">
        <rect x="-175" y="-26" width="350" height="52" rx="6" fill="#1e293b" stroke="#ef4444" stroke-width="5"/>
        <text x="0" y="10" text-anchor="middle" font-family="Impact, sans-serif" font-size="32" fill="#facc15">⚠ FOREIGN AGENT! ⚠</text>
      </g>
    `,
  },
  {
    id: 'stamp_ministry_approved',
    label: 'MINISTRY APPROVED',
    tags: ['heroic', 'regime', 'patriotic', 'official'],
    sentiment: 'heroic',
    render: () => `
      <g transform="translate(534 74) rotate(-10)" pointer-events="none">
        <circle cx="0" cy="0" r="52" fill="#dc2626" fill-opacity="0.9" stroke="#facc15" stroke-width="5"/>
        <circle cx="0" cy="0" r="42" fill="none" stroke="#fef08a" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="0" y="-6" text-anchor="middle" font-family="Impact, sans-serif" font-size="16" fill="#fef08a">MINISTRY</text>
        <text x="0" y="14" text-anchor="middle" font-family="Impact, sans-serif" font-size="16" fill="#ffffff">APPROVED</text>
      </g>
    `,
  },
];
