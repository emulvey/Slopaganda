import { INK } from './palettes.js';

/**
 * Modular Cartoon Props / Slop Stickers (centered around 0,0 in a -60..60 box)
 * Each prop has `tags` and `sentiment` for request generation & scoring.
 */

export const props = [
  {
    id: 'prop_cash_sacks',
    label: 'Sacks of Cash',
    tags: ['money', 'cash', 'wealth', 'bribe', 'economy'],
    sentiment: 'neutral',
    render: () => `
      <g>
        <path d="M-38 42 C-44 10 -28 -18 -10 -20 L-16 -36 L14 -36 L8 -20 C28 -18 44 10 38 42 Z"
          fill="#d4a373" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <rect x="-14" y="-24" width="28" height="8" rx="3" fill="#ef4444" stroke="${INK}" stroke-width="3"/>
        <text x="0" y="24" text-anchor="middle" font-family="Impact, sans-serif" font-size="38" fill="#15803d" stroke="${INK}" stroke-width="2">$</text>
        <rect x="14" y="24" width="32" height="18" rx="3" fill="#22c55e" stroke="${INK}" stroke-width="3" transform="rotate(-12 30 33)"/>
      </g>
    `,
  },
  {
    id: 'prop_chart_up',
    label: 'Stonks Arrow Up',
    tags: ['economy', 'chart', 'heroic', 'victory', 'wealth'],
    sentiment: 'heroic',
    render: () => `
      <rect x="-46" y="-42" width="92" height="84" rx="10" fill="#0f172a" stroke="${INK}" stroke-width="4"/>
      <polyline points="-34,26 -10,4 8,14 30,-22" fill="none" stroke="#4ade80" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="38,-34 14,-24 34,-8" fill="#4ade80" stroke="${INK}" stroke-width="3"/>
    `,
  },
  {
    id: 'prop_chart_down',
    label: 'Crashing Chart',
    tags: ['economy', 'chart', 'collapse', 'humiliating', 'disaster'],
    sentiment: 'humiliating',
    render: () => `
      <rect x="-46" y="-42" width="92" height="84" rx="10" fill="#1f1215" stroke="${INK}" stroke-width="4"/>
      <polyline points="-34,-24 -10,-6 8,-14 30,22" fill="none" stroke="#ef4444" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="38,34 14,24 34,8" fill="#ef4444" stroke="${INK}" stroke-width="3"/>
    `,
  },
  {
    id: 'prop_gold_medal',
    label: 'Giant Gold Medal',
    tags: ['heroic', 'medal', 'victory', 'patriotic', 'military'],
    sentiment: 'heroic',
    render: () => `
      <polygon points="-24,-48 -4,-48 6,-12 -14,-12" fill="#dc2626" stroke="${INK}" stroke-width="3.5"/>
      <polygon points="24,-48 4,-48 -6,-12 14,-12" fill="#2563eb" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="0" cy="12" r="32" fill="#facc15" stroke="${INK}" stroke-width="4"/>
      <circle cx="0" cy="12" r="24" fill="#eab308" stroke="${INK}" stroke-width="2.5"/>
      <polygon points="0,-6 5,7 19,7 8,15 12,28 0,20 -12,28 -8,15 -19,7 -5,7" fill="#fef08a" stroke="${INK}" stroke-width="2.5"/>
    `,
  },
  {
    id: 'prop_crown',
    label: 'Golden Crown',
    tags: ['heroic', 'king', 'crown', 'leader', 'wealth'],
    sentiment: 'heroic',
    render: () => `
      <path d="M-42 26 L-48 -24 L-18 0 L0 -34 L18 0 L48 -24 L42 26 Z"
        fill="#facc15" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="0" cy="8" r="7" fill="#dc2626" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="-24" cy="10" r="5.5" fill="#2563eb" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="24" cy="10" r="5.5" fill="#22c55e" stroke="${INK}" stroke-width="2.5"/>
    `,
  },
  {
    id: 'prop_handcuffs',
    label: 'Silver Handcuffs',
    tags: ['humiliating', 'scandal', 'jail', 'corrupt', 'arrest'],
    sentiment: 'humiliating',
    render: () => `
      <circle cx="-24" cy="10" r="22" fill="none" stroke="#cbd5e1" stroke-width="10"/>
      <circle cx="-24" cy="10" r="22" fill="none" stroke="${INK}" stroke-width="3"/>
      <circle cx="24" cy="10" r="22" fill="none" stroke="#cbd5e1" stroke-width="10"/>
      <circle cx="24" cy="10" r="22" fill="none" stroke="${INK}" stroke-width="3"/>
      <rect x="-12" y="-18" width="24" height="10" rx="4" fill="#94a3b8" stroke="${INK}" stroke-width="3"/>
      <circle cx="-24" cy="-12" r="5" fill="#64748b" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="24" cy="-12" r="5" fill="#64748b" stroke="${INK}" stroke-width="2.5"/>
    `,
  },
  {
    id: 'prop_clown_wig',
    label: 'Clown Wig & Nose',
    tags: ['humiliating', 'clown', 'fool', 'ridiculous', 'joke'],
    sentiment: 'humiliating',
    render: () => `
      <g stroke="${INK}" stroke-width="3.5">
        <circle cx="-30" cy="-12" r="18" fill="#ef4444"/>
        <circle cx="-12" cy="-26" r="18" fill="#facc15"/>
        <circle cx="12" cy="-26" r="18" fill="#22c55e"/>
        <circle cx="30" cy="-12" r="18" fill="#3b82f6"/>
        <circle cx="0" cy="-14" r="16" fill="#a855f7"/>
        <circle cx="0" cy="24" r="14" fill="#dc2626"/>
        <circle cx="-4" cy="20" r="4" fill="#ffffff" stroke="none" opacity="0.7"/>
      </g>
    `,
  },
  {
    id: 'prop_laser_eyes',
    label: 'Glowing Laser Eyes',
    tags: ['heroic', 'epic', 'futuristic', 'laser', 'meme'],
    sentiment: 'heroic',
    render: () => `
      <g>
        <polygon points="-22,-4 -58,-18 -58,10" fill="#ef4444" opacity="0.85"/>
        <polygon points="22,-4 58,-18 58,10" fill="#ef4444" opacity="0.85"/>
        <circle cx="-20" cy="-4" r="11" fill="#fef08a" stroke="#ef4444" stroke-width="4"/>
        <circle cx="20" cy="-4" r="11" fill="#fef08a" stroke="#ef4444" stroke-width="4"/>
        <line x1="-20" y1="-4" x2="-58" y2="-4" stroke="#ffffff" stroke-width="4"/>
        <line x1="20" y1="-4" x2="58" y2="-4" stroke="#ffffff" stroke-width="4"/>
      </g>
    `,
  },
  {
    id: 'prop_flaming_briefcase',
    label: 'Flaming Briefcase',
    tags: ['humiliating', 'scandal', 'fire', 'corrupt', 'disaster'],
    sentiment: 'humiliating',
    render: () => `
      <path d="M-28 -14 Q-16 -54 0 -26 Q18 -58 28 -14 Z" fill="#f97316" stroke="${INK}" stroke-width="3.5"/>
      <path d="M-14 -14 Q0 -40 14 -14 Z" fill="#facc15"/>
      <rect x="-40" y="-12" width="80" height="54" rx="7" fill="#7c2d12" stroke="${INK}" stroke-width="4"/>
      <path d="M-14 -12 L-14 -24 L14 -24 L14 -12" fill="none" stroke="${INK}" stroke-width="5"/>
      <rect x="-8" y="10" width="16" height="10" rx="2" fill="#facc15" stroke="${INK}" stroke-width="2.5"/>
    `,
  },
  {
    id: 'prop_scandal_paper',
    label: 'Scandal Tabloid',
    tags: ['humiliating', 'media', 'scandal', 'news', 'exposed'],
    sentiment: 'humiliating',
    render: () => `
      <g transform="rotate(-8)">
        <rect x="-44" y="-36" width="88" height="72" rx="4" fill="#f8fafc" stroke="${INK}" stroke-width="4"/>
        <rect x="-36" y="-28" width="72" height="18" fill="#dc2626"/>
        <text x="0" y="-14" text-anchor="middle" font-family="Impact, sans-serif" font-size="15" fill="#ffffff">SCANDAL!</text>
        <rect x="-36" y="-2" width="32" height="28" fill="#cbd5e1" stroke="${INK}" stroke-width="2"/>
        <line x1="4" y1="4" x2="34" y2="4" stroke="${INK}" stroke-width="3"/>
        <line x1="4" y1="14" x2="34" y2="14" stroke="${INK}" stroke-width="3"/>
        <line x1="4" y1="24" x2="26" y2="24" stroke="${INK}" stroke-width="3"/>
      </g>
    `,
  },
  {
    id: 'prop_rocket',
    label: 'Patriotic Rocket',
    tags: ['heroic', 'space', 'epic', 'military', 'futuristic'],
    sentiment: 'heroic',
    render: () => `
      <g transform="rotate(28)">
        <path d="M0 -48 C18 -26 20 8 16 28 L-16 28 C-20 8 -18 -26 0 -48 Z" fill="#f8fafc" stroke="${INK}" stroke-width="4"/>
        <path d="M0 -48 C10 -34 14 -22 15 -14 L-15 -14 C-14 -22 -10 -34 0 -48 Z" fill="#dc2626" stroke="${INK}" stroke-width="3"/>
        <circle cx="0" cy="0" r="9" fill="#38bdf8" stroke="${INK}" stroke-width="3"/>
        <polygon points="-16,12 -32,32 -14,28" fill="#dc2626" stroke="${INK}" stroke-width="3"/>
        <polygon points="16,12 32,32 14,28" fill="#dc2626" stroke="${INK}" stroke-width="3"/>
        <path d="M-10 28 L0 52 L10 28 Z" fill="#f97316" stroke="${INK}" stroke-width="3"/>
      </g>
    `,
  },
  {
    id: 'prop_press_mics',
    label: 'Press Swarm Mics',
    tags: ['neutral', 'media', 'news', 'broadcast', 'interview'],
    sentiment: 'neutral',
    render: () => `
      <g stroke="${INK}" stroke-width="3.5" stroke-linecap="round">
        <line x1="-28" y1="42" x2="-12" y2="-4" stroke-width="6"/>
        <ellipse cx="-10" cy="-12" rx="11" ry="14" fill="#ef4444"/>
        <line x1="0" y1="44" x2="0" y2="-10" stroke-width="6"/>
        <ellipse cx="0" cy="-20" rx="11" ry="14" fill="#2563eb"/>
        <line x1="28" y1="42" x2="14" y2="-4" stroke-width="6"/>
        <ellipse cx="16" cy="-12" rx="11" ry="14" fill="#facc15"/>
      </g>
    `,
  },
  {
    id: 'prop_rubber_duck',
    label: 'Suspicious Duck',
    tags: ['humiliating', 'ridiculous', 'joke', 'meme', 'silly'],
    sentiment: 'humiliating',
    render: () => `
      <ellipse cx="-2" cy="16" rx="34" ry="22" fill="#facc15" stroke="${INK}" stroke-width="4"/>
      <circle cx="16" cy="-12" r="18" fill="#facc15" stroke="${INK}" stroke-width="4"/>
      <polygon points="30,-16 48,-10 30,-4" fill="#f97316" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="22" cy="-16" r="3.5" fill="${INK}"/>
      <path d="M-18 14 Q-4 24 10 14" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'prop_six_fingers',
    label: '6-Finger AI Hand',
    tags: ['meme', 'ai', 'slop', 'neutral'],
    sentiment: 'neutral',
    render: () => `
      <g fill="#f7cca8" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round">
        <rect x="-26" y="4" width="52" height="36" rx="12"/>
        <rect x="-32" y="-22" width="10" height="32" rx="5"/>
        <rect x="-20" y="-34" width="10" height="42" rx="5"/>
        <rect x="-8" y="-38" width="10" height="46" rx="5"/>
        <rect x="4" y="-36" width="10" height="44" rx="5"/>
        <rect x="16" y="-30" width="10" height="38" rx="5"/>
        <rect x="26" y="-12" width="10" height="28" rx="5" transform="rotate(25 31 2)"/>
      </g>
      <text x="0" y="29" text-anchor="middle" font-family="Impact, sans-serif" font-size="14" fill="${INK}">AI™</text>
    `,
  },
];
