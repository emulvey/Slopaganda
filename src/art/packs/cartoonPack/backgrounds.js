import { INK } from './palettes.js';

/**
 * Modular Cartoon Scene Backgrounds (640x420 viewBox)
 * Each background carries semantic `tags` and `sentiment` ('heroic' | 'humiliating' | 'neutral')
 * used by the request generator and scoring engine.
 */

export const backgrounds = [
  {
    id: 'bg_golden_sunset',
    label: 'Heroic Sunset',
    tags: ['heroic', 'sunset', 'patriotic', 'epic', 'sky'],
    sentiment: 'heroic',
    render: () => `
      <defs>
        <linearGradient id="g_sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ff6b35"/>
          <stop offset="55%" stop-color="#ffb627"/>
          <stop offset="100%" stop-color="#ffe58f"/>
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#g_sun)"/>
      <g opacity="0.28" fill="#fff7cc">
        <polygon points="320,250 0,0 110,0"/>
        <polygon points="320,250 220,0 340,0"/>
        <polygon points="320,250 450,0 590,0"/>
        <polygon points="320,250 640,70 640,180"/>
        <polygon points="320,250 0,100 0,200"/>
      </g>
      <circle cx="320" cy="255" r="105" fill="#fff3b0" stroke="#ff9f1c" stroke-width="5"/>
      <path d="M0 320 L120 240 L230 305 L350 225 L490 300 L640 230 L640 420 L0 420 Z"
        fill="#7f2b22" stroke="${INK}" stroke-width="4"/>
      <path d="M0 355 Q180 315 360 350 T640 340 L640 420 L0 420 Z"
        fill="#471819" stroke="${INK}" stroke-width="4"/>
    `,
  },
  {
    id: 'bg_parade_square',
    label: 'Military Parade',
    tags: ['heroic', 'military', 'patriotic', 'regime', 'parade'],
    sentiment: 'heroic',
    render: () => `
      <rect width="640" height="250" fill="#7ec4e8"/>
      <rect y="250" width="640" height="170" fill="#9ca3af" stroke="${INK}" stroke-width="4"/>
      <polygon points="220,250 420,250 560,420 80,420" fill="#b91c1c" stroke="${INK}" stroke-width="4"/>
      <polygon points="245,250 395,250 510,420 130,420" fill="#dc2626"/>
      <rect x="60" y="95" width="110" height="155" fill="#d6cbb8" stroke="${INK}" stroke-width="4"/>
      <rect x="470" y="95" width="110" height="155" fill="#d6cbb8" stroke="${INK}" stroke-width="4"/>
      <rect x="195" y="130" width="250" height="120" fill="#e5dccb" stroke="${INK}" stroke-width="4"/>
      <rect x="92" y="120" width="44" height="90" fill="#b91c1c" stroke="${INK}" stroke-width="3"/>
      <rect x="502" y="120" width="44" height="90" fill="#b91c1c" stroke="${INK}" stroke-width="3"/>
      <polygon points="114,148 119,161 133,161 122,169 126,182 114,174 102,182 106,169 95,161 109,161" fill="#facc15"/>
      <polygon points="524,148 529,161 543,161 532,169 536,182 524,174 512,182 516,169 505,161 519,161" fill="#facc15"/>
      <g fill="#374151" stroke="${INK}" stroke-width="2.5">
        <circle cx="80" cy="285" r="10"/><circle cx="110" cy="285" r="10"/><circle cx="140" cy="285" r="10"/>
        <circle cx="500" cy="285" r="10"/><circle cx="530" cy="285" r="10"/><circle cx="560" cy="285" r="10"/>
      </g>
    `,
  },
  {
    id: 'bg_stonks_chart',
    label: 'Booming Economy',
    tags: ['heroic', 'economy', 'money', 'wealth', 'chart'],
    sentiment: 'heroic',
    render: () => `
      <rect width="640" height="420" fill="#0f293a"/>
      <g stroke="#1e4963" stroke-width="2">
        <line x1="0" y1="70" x2="640" y2="70"/><line x1="0" y1="140" x2="640" y2="140"/>
        <line x1="0" y1="210" x2="640" y2="210"/><line x1="0" y1="280" x2="640" y2="280"/>
        <line x1="0" y1="350" x2="640" y2="350"/>
        <line x1="106" y1="0" x2="106" y2="420"/><line x1="212" y1="0" x2="212" y2="420"/>
        <line x1="320" y1="0" x2="320" y2="420"/><line x1="428" y1="0" x2="428" y2="420"/>
        <line x1="534" y1="0" x2="534" y2="420"/>
      </g>
      <polygon points="0,390 130,330 240,340 370,220 470,235 585,68 640,120 640,420 0,420"
        fill="#22c55e" opacity="0.28"/>
      <polyline points="20,375 130,320 240,332 370,210 470,226 582,74"
        fill="none" stroke="#4ade80" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="608,42 544,68 594,114" fill="#4ade80" stroke="${INK}" stroke-width="4"/>
      <text x="36" y="64" font-family="Impact, sans-serif" font-size="36" fill="#86efac" opacity="0.55">GDP +9,400%</text>
    `,
  },
  {
    id: 'bg_dumpster_alley',
    label: 'Burning Dumpster',
    tags: ['humiliating', 'trash', 'disaster', 'fire', 'collapse'],
    sentiment: 'humiliating',
    render: () => `
      <rect width="640" height="420" fill="#3a2f3d"/>
      <rect x="0" y="0" width="150" height="310" fill="#52434f" stroke="${INK}" stroke-width="4"/>
      <rect x="490" y="0" width="150" height="310" fill="#52434f" stroke="${INK}" stroke-width="4"/>
      <rect y="300" width="640" height="120" fill="#2c2933" stroke="${INK}" stroke-width="4"/>
      <g>
        <path d="M220 230 Q250 110 295 190 Q330 75 375 185 Q420 120 430 235 Z"
          fill="#f97316" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M255 230 Q285 150 320 200 Q345 125 385 225 Z" fill="#facc15"/>
      </g>
      <rect x="195" y="218" width="250" height="125" rx="6" fill="#2f6f4e" stroke="${INK}" stroke-width="5"/>
      <line x1="195" y1="248" x2="445" y2="248" stroke="${INK}" stroke-width="4"/>
      <rect x="230" y="266" width="180" height="54" fill="#255a3e" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="145" cy="365" rx="34" ry="18" fill="#6b7280" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="515" cy="360" rx="28" ry="16" fill="#4b5563" stroke="${INK}" stroke-width="3"/>
    `,
  },
  {
    id: 'bg_moon_base',
    label: 'Patriotic Moon',
    tags: ['heroic', 'space', 'epic', 'futuristic'],
    sentiment: 'heroic',
    render: () => `
      <rect width="640" height="420" fill="#0d1329"/>
      <g fill="#ffffff">
        <circle cx="68" cy="60" r="3"/><circle cx="140" cy="110" r="2"/><circle cx="220" cy="48" r="3.5"/>
        <circle cx="380" cy="74" r="2.5"/><circle cx="480" cy="44" r="3"/><circle cx="574" cy="96" r="2.5"/>
        <circle cx="110" cy="190" r="2"/><circle cx="540" cy="180" r="3"/>
      </g>
      <circle cx="520" cy="108" r="56" fill="#2563eb" stroke="${INK}" stroke-width="4"/>
      <path d="M485 95 Q515 78 545 102 Q530 128 498 122 Z" fill="#22c55e"/>
      <path d="M0 300 Q320 245 640 300 L640 420 L0 420 Z" fill="#cbd5e1" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="150" cy="345" rx="44" ry="14" fill="#94a3b8" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="490" cy="358" rx="54" ry="16" fill="#94a3b8" stroke="${INK}" stroke-width="3"/>
      <line x1="90" y1="185" x2="90" y2="305" stroke="#e2e8f0" stroke-width="5"/>
      <polygon points="90,185 162,202 90,224" fill="#ef4444" stroke="${INK}" stroke-width="3"/>
    `,
  },
  {
    id: 'bg_palace_balcony',
    label: 'Golden Palace',
    tags: ['heroic', 'palace', 'wealth', 'regime'],
    sentiment: 'heroic',
    render: () => `
      <rect width="640" height="420" fill="#60a5fa"/>
      <rect x="0" y="0" width="90" height="420" fill="#fef3c7" stroke="${INK}" stroke-width="4"/>
      <rect x="550" y="0" width="90" height="420" fill="#fef3c7" stroke="${INK}" stroke-width="4"/>
      <path d="M0 0 L150 0 C130 110 70 160 0 185 Z" fill="#991b1b" stroke="${INK}" stroke-width="4"/>
      <path d="M640 0 L490 0 C510 110 570 160 640 185 Z" fill="#991b1b" stroke="${INK}" stroke-width="4"/>
      <rect x="0" y="310" width="640" height="110" fill="#fde68a" stroke="${INK}" stroke-width="4"/>
      <rect x="0" y="295" width="640" height="22" fill="#f59e0b" stroke="${INK}" stroke-width="4"/>
      <g fill="#fef9c3" stroke="${INK}" stroke-width="3">
        <rect x="60" y="317" width="24" height="90" rx="8"/><rect x="140" y="317" width="24" height="90" rx="8"/>
        <rect x="220" y="317" width="24" height="90" rx="8"/><rect x="300" y="317" width="24" height="90" rx="8"/>
        <rect x="380" y="317" width="24" height="90" rx="8"/><rect x="460" y="317" width="24" height="90" rx="8"/>
        <rect x="540" y="317" width="24" height="90" rx="8"/>
      </g>
    `,
  },
  {
    id: 'bg_news_studio',
    label: 'Breaking News TV',
    tags: ['neutral', 'media', 'tv', 'broadcast', 'news'],
    sentiment: 'neutral',
    render: () => `
      <defs>
        <linearGradient id="g_tv" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1d3557"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#g_tv)"/>
      <circle cx="320" cy="185" r="145" fill="none" stroke="#38bdf8" stroke-width="4" opacity="0.35"/>
      <ellipse cx="320" cy="185" rx="145" ry="52" fill="none" stroke="#38bdf8" stroke-width="3" opacity="0.35"/>
      <ellipse cx="320" cy="185" rx="68" ry="145" fill="none" stroke="#38bdf8" stroke-width="3" opacity="0.35"/>
      <rect x="30" y="24" width="126" height="36" rx="4" fill="#dc2626" stroke="${INK}" stroke-width="3"/>
      <text x="93" y="49" text-anchor="middle" font-family="Impact, sans-serif" font-size="22" fill="#ffffff">● LIVE</text>
      <path d="M90 325 L550 325 L600 420 L40 420 Z" fill="#e2e8f0" stroke="${INK}" stroke-width="4"/>
      <rect x="115" y="348" width="410" height="24" rx="4" fill="#dc2626" stroke="${INK}" stroke-width="3"/>
    `,
  },
  {
    id: 'bg_muddy_swamp',
    label: 'Corrupt Swamp',
    tags: ['humiliating', 'swamp', 'corrupt', 'dirty', 'smear'],
    sentiment: 'humiliating',
    render: () => `
      <rect width="640" height="260" fill="#7c8a65"/>
      <circle cx="520" cy="86" r="36" fill="#d9e29c" opacity="0.7"/>
      <path d="M0 245 Q160 215 320 240 T640 230 L640 420 L0 420 Z" fill="#4f5d2f" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="180" cy="340" rx="52" ry="15" fill="#6b7c3f" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="450" cy="355" rx="64" ry="18" fill="#6b7c3f" stroke="${INK}" stroke-width="3"/>
      <circle cx="150" cy="300" r="9" fill="#9fb854" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="490" cy="295" r="12" fill="#9fb854" stroke="${INK}" stroke-width="2.5"/>
      <path d="M60 250 L60 110 M55 170 L20 135 M65 150 L98 122" stroke="#362c24" stroke-width="10" stroke-linecap="round"/>
      <path d="M580 245 L580 120 M575 168 L540 136" stroke="#362c24" stroke-width="9" stroke-linecap="round"/>
    `,
  },
  {
    id: 'bg_victory_podium',
    label: 'Victory Stadium',
    tags: ['heroic', 'victory', 'podium', 'winner', 'election'],
    sentiment: 'heroic',
    render: () => `
      <rect width="640" height="420" fill="#1e3a8a"/>
      <polygon points="0,0 180,0 320,300" fill="#fef08a" opacity="0.2"/>
      <polygon points="640,0 460,0 320,300" fill="#fef08a" opacity="0.2"/>
      <rect y="270" width="640" height="150" fill="#2563eb" stroke="${INK}" stroke-width="4"/>
      <rect x="230" y="295" width="180" height="125" fill="#facc15" stroke="${INK}" stroke-width="4"/>
      <rect x="90" y="335" width="140" height="85" fill="#cbd5e1" stroke="${INK}" stroke-width="4"/>
      <rect x="410" y="348" width="140" height="72" fill="#d97706" stroke="${INK}" stroke-width="4"/>
      <text x="320" y="370" text-anchor="middle" font-family="Impact, sans-serif" font-size="56" fill="${INK}">#1</text>
      <g>
        <rect x="90" y="65" width="14" height="14" fill="#ef4444" transform="rotate(20 90 65)"/>
        <rect x="210" y="95" width="12" height="12" fill="#facc15" transform="rotate(-15 210 95)"/>
        <rect x="460" y="70" width="14" height="14" fill="#4ade80" transform="rotate(35 460 70)"/>
        <rect x="550" y="120" width="12" height="12" fill="#f472b6" transform="rotate(-25 550 120)"/>
      </g>
    `,
  },
  {
    id: 'bg_courtroom',
    label: 'Scandal Courtroom',
    tags: ['humiliating', 'scandal', 'jail', 'court', 'corrupt'],
    sentiment: 'humiliating',
    render: () => `
      <rect width="640" height="420" fill="#6b4226"/>
      <g fill="#57341d" stroke="${INK}" stroke-width="3">
        <rect x="28" y="28" width="110" height="230"/><rect x="166" y="28" width="110" height="230"/>
        <rect x="364" y="28" width="110" height="230"/><rect x="502" y="28" width="110" height="230"/>
      </g>
      <circle cx="320" cy="115" r="48" fill="#eab308" stroke="${INK}" stroke-width="4"/>
      <path d="M294 118 L346 118 M320 90 L320 140 M296 118 L286 135 L306 135 Z M344 118 L334 135 L354 135 Z"
        stroke="${INK}" stroke-width="3.5" fill="#fef08a"/>
      <rect x="0" y="290" width="640" height="130" fill="#8b5a2b" stroke="${INK}" stroke-width="4"/>
      <rect x="180" y="265" width="280" height="155" fill="#4a2c16" stroke="${INK}" stroke-width="4"/>
      <text x="320" y="346" text-anchor="middle" font-family="Impact, sans-serif" font-size="30" fill="#facc15">INQUIRY DOCK</text>
    `,
  },
];
