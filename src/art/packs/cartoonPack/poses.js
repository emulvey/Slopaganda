import { INK } from './palettes.js';

/**
 * Modular Cartoon Character Poses / Bodies (220x260 viewBox)
 * Each pose defines `headAnchor: { x, y, scale, rotation }` where any generated
 * character's cartoon head automatically mounts!
 */

export const poses = [
  {
    id: 'pose_muscular_hero',
    label: 'Ultra-Buff Hero',
    tags: ['heroic', 'muscular', 'strong', 'shirtless', 'cape'],
    sentiment: 'heroic',
    headAnchor: { x: 110, y: 58, scale: 0.56, rotation: 0 },
    render: ({ skin }) => `
      <!-- Flowing heroic cape -->
      <path d="M62 92 L24 238 L196 238 L158 92 Z" fill="#dc2626" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Massive flexed arms -->
      <path d="M58 106 C24 108 16 142 36 164 C50 176 66 158 64 138" fill="${skin.base}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M162 106 C196 108 204 142 184 164 C170 176 154 158 156 138" fill="${skin.base}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="34" cy="112" r="14" fill="${skin.base}" stroke="${INK}" stroke-width="4"/>
      <circle cx="186" cy="112" r="14" fill="${skin.base}" stroke="${INK}" stroke-width="4"/>
      <!-- Ridiculous chiseled torso -->
      <path d="M60 94 L160 94 L144 196 L76 196 Z" fill="${skin.base}" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M72 114 Q90 132 108 118 Q126 132 148 114" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="110" y1="120" x2="110" y2="180" stroke="${skin.shadow}" stroke-width="3"/>
      <path d="M88 144 L132 144 M90 162 L130 162" stroke="${skin.shadow}" stroke-width="3" stroke-linecap="round"/>
      <!-- Belt & pants -->
      <rect x="74" y="192" width="72" height="18" fill="#1e293b" stroke="${INK}" stroke-width="4"/>
      <rect x="98" y="190" width="24" height="22" rx="4" fill="#facc15" stroke="${INK}" stroke-width="3.5"/>
      <path d="M74 210 L146 210 L152 254 L116 254 L110 226 L104 254 L68 254 Z" fill="#1d4ed8" stroke="${INK}" stroke-width="4"/>
    `,
  },
  {
    id: 'pose_eagle_rider',
    label: 'Giant Eagle Rider',
    tags: ['heroic', 'eagle', 'riding', 'patriotic', 'epic'],
    sentiment: 'heroic',
    headAnchor: { x: 112, y: 52, scale: 0.48, rotation: -3 },
    render: () => `
      <!-- Massive eagle wings -->
      <path d="M110 154 L10 92 L26 132 L12 152 L44 166 L26 184 L82 186 Z" fill="#6b4423" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M110 154 L210 92 L194 132 L208 152 L176 166 L194 184 L138 186 Z" fill="#6b4423" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <!-- Rider torso -->
      <path d="M86 84 L136 84 L142 156 L80 156 Z" fill="#1e3a8a" stroke="${INK}" stroke-width="4"/>
      <polygon points="104,86 116,86 118,128 102,128" fill="#dc2626" stroke="${INK}" stroke-width="2.5"/>
      <!-- Eagle body & fierce head -->
      <ellipse cx="110" cy="184" rx="48" ry="38" fill="#5c3a1e" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="152" cy="154" r="24" fill="#ffffff" stroke="${INK}" stroke-width="4"/>
      <path d="M170 148 L196 158 L170 166 Z" fill="#facc15" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="158" cy="150" r="4" fill="${INK}"/>
      <path d="M148 144 L164 148" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Talons -->
      <path d="M88 218 L76 244 M94 220 L92 246 M128 218 L142 244 M122 220 L124 246" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
    `,
  },
  {
    id: 'pose_pointing_general',
    label: 'Heroic Commander',
    tags: ['heroic', 'military', 'pointing', 'leader', 'regime'],
    sentiment: 'heroic',
    headAnchor: { x: 104, y: 58, scale: 0.54, rotation: 0 },
    render: ({ skin }) => `
      <!-- Pointing arm -->
      <path d="M138 104 L198 86 L204 106 L142 128 Z" fill="#3f5132" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="202" cy="94" r="11" fill="${skin.base}" stroke="${INK}" stroke-width="3.5"/>
      <!-- Uniform coat -->
      <path d="M62 96 L146 96 L154 214 L54 214 Z" fill="#495d3a" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <rect x="54" y="92" width="26" height="11" rx="3" fill="#facc15" stroke="${INK}" stroke-width="3"/>
      <rect x="128" y="92" width="26" height="11" rx="3" fill="#facc15" stroke="${INK}" stroke-width="3"/>
      <!-- Excessive medals -->
      <circle cx="80" cy="126" r="7" fill="#facc15" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="96" cy="126" r="7" fill="#ef4444" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="80" cy="144" r="7" fill="#38bdf8" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="96" cy="144" r="7" fill="#facc15" stroke="${INK}" stroke-width="2.5"/>
      <rect x="56" y="176" width="96" height="16" fill="#291d14" stroke="${INK}" stroke-width="3.5"/>
      <rect x="94" y="174" width="20" height="20" fill="#facc15" stroke="${INK}" stroke-width="3"/>
      <path d="M68 214 L140 214 L144 254 L110 254 L104 228 L98 254 L64 254 Z" fill="#2f3c25" stroke="${INK}" stroke-width="4"/>
    `,
  },
  {
    id: 'pose_golden_throne',
    label: 'Golden Throne',
    tags: ['heroic', 'throne', 'king', 'wealth', 'regime'],
    sentiment: 'heroic',
    headAnchor: { x: 110, y: 66, scale: 0.5, rotation: 0 },
    render: () => `
      <!-- Ornate golden throne back -->
      <path d="M40 34 C40 16 180 16 180 34 L174 220 L46 220 Z" fill="#eab308" stroke="${INK}" stroke-width="4.5"/>
      <rect x="56" y="42" width="108" height="156" rx="18" fill="#991b1b" stroke="${INK}" stroke-width="3.5"/>
      <!-- Royal torso -->
      <path d="M74 102 L146 102 L156 186 L64 186 Z" fill="#b91c1c" stroke="${INK}" stroke-width="4"/>
      <path d="M72 100 Q110 120 148 100 L144 118 Q110 134 76 118 Z" fill="#f8fafc" stroke="${INK}" stroke-width="3"/>
      <!-- Armrests -->
      <rect x="34" y="156" width="28" height="84" rx="6" fill="#facc15" stroke="${INK}" stroke-width="4"/>
      <rect x="158" y="156" width="28" height="84" rx="6" fill="#facc15" stroke="${INK}" stroke-width="4"/>
      <rect x="44" y="184" width="132" height="32" fill="#f59e0b" stroke="${INK}" stroke-width="4"/>
      <!-- Legs -->
      <rect x="76" y="198" width="24" height="52" rx="6" fill="#1e293b" stroke="${INK}" stroke-width="3.5"/>
      <rect x="120" y="198" width="24" height="52" rx="6" fill="#1e293b" stroke="${INK}" stroke-width="3.5"/>
    `,
  },
  {
    id: 'pose_cyber_bear',
    label: 'Armored Bear Rider',
    tags: ['heroic', 'bear', 'riding', 'strong', 'epic'],
    sentiment: 'heroic',
    headAnchor: { x: 112, y: 54, scale: 0.48, rotation: 0 },
    render: ({ skin }) => `
      <!-- Rider upper torso (shirtless strongman) -->
      <path d="M84 86 L140 86 L134 146 L90 146 Z" fill="${skin.base}" stroke="${INK}" stroke-width="4"/>
      <!-- Giant bear -->
      <ellipse cx="106" cy="184" rx="74" ry="44" fill="#6b4423" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="170" cy="158" r="28" fill="#6b4423" stroke="${INK}" stroke-width="4.5"/>
      <circle cx="152" cy="134" r="9" fill="#6b4423" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="182" cy="136" r="9" fill="#6b4423" stroke="${INK}" stroke-width="3.5"/>
      <ellipse cx="184" cy="166" rx="14" ry="10" fill="#a47551" stroke="${INK}" stroke-width="3"/>
      <circle cx="192" cy="162" r="4.5" fill="${INK}"/>
      <!-- Cyber visor on bear -->
      <rect x="160" y="146" width="26" height="9" rx="3" fill="#ef4444" stroke="${INK}" stroke-width="2.5"/>
      <!-- Legs -->
      <rect x="52" y="210" width="26" height="40" rx="8" fill="#52331a" stroke="${INK}" stroke-width="4"/>
      <rect x="132" y="210" width="26" height="40" rx="8" fill="#52331a" stroke="${INK}" stroke-width="4"/>
    `,
  },
  {
    id: 'pose_diplomat',
    label: 'Statesman Suit',
    tags: ['neutral', 'suit', 'diplomat', 'politician', 'media'],
    sentiment: 'neutral',
    headAnchor: { x: 110, y: 58, scale: 0.56, rotation: 0 },
    render: () => `
      <path d="M58 98 C64 90 156 90 162 98 L170 210 L50 210 Z" fill="#1e293b" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <polygon points="94,94 110,148 126,94" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
      <polygon points="105,104 115,104 118,162 102,162" fill="#dc2626" stroke="${INK}" stroke-width="2.8"/>
      <path d="M68 210 L152 210 L156 254 L116 254 L110 226 L104 254 L64 254 Z" fill="#0f172a" stroke="${INK}" stroke-width="4"/>
    `,
  },
  {
    id: 'pose_podium_champ',
    label: 'Trophy Winner',
    tags: ['heroic', 'winner', 'trophy', 'victory', 'election'],
    sentiment: 'heroic',
    headAnchor: { x: 106, y: 60, scale: 0.54, rotation: 0 },
    render: ({ skin }) => `
      <!-- Raised arms -->
      <path d="M68 104 L36 62 L52 50 L82 96 Z" fill="#1d4ed8" stroke="${INK}" stroke-width="4"/>
      <path d="M144 104 L176 62 L160 50 L130 96 Z" fill="#1d4ed8" stroke="${INK}" stroke-width="4"/>
      <circle cx="42" cy="54" r="10" fill="${skin.base}" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="170" cy="54" r="10" fill="${skin.base}" stroke="${INK}" stroke-width="3.5"/>
      <!-- Giant Trophy -->
      <path d="M154 14 L196 14 L188 52 L162 52 Z" fill="#facc15" stroke="${INK}" stroke-width="3.5"/>
      <rect x="169" y="52" width="12" height="14" fill="#eab308" stroke="${INK}" stroke-width="3"/>
      <rect x="160" y="64" width="30" height="8" fill="#ca8a04" stroke="${INK}" stroke-width="3"/>
      <!-- Suit -->
      <path d="M68 96 L144 96 L152 212 L60 212 Z" fill="#1d4ed8" stroke="${INK}" stroke-width="4.5"/>
      <polygon points="94,96 106,138 118,96" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
      <path d="M70 212 L142 212 L146 254 L112 254 L106 226 L100 254 L66 254 Z" fill="#1e293b" stroke="${INK}" stroke-width="4"/>
    `,
  },
  {
    id: 'pose_trash_can',
    label: 'Trash Can Crybaby',
    tags: ['humiliating', 'trash', 'loser', 'crying', 'garbage'],
    sentiment: 'humiliating',
    headAnchor: { x: 110, y: 74, scale: 0.56, rotation: 6 },
    render: ({ skin }) => `
      <!-- Stink lines -->
      <path d="M64 44 Q54 32 64 20 M158 48 Q168 36 158 24" fill="none" stroke="#84cc16" stroke-width="4" stroke-linecap="round"/>
      <!-- Little gripping hands -->
      <circle cx="62" cy="116" r="11" fill="${skin.base}" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="158" cy="116" r="11" fill="${skin.base}" stroke="${INK}" stroke-width="3.5"/>
      <!-- Metal trash can -->
      <path d="M48 118 L172 118 L158 248 L62 248 Z" fill="#94a3b8" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <rect x="40" y="108" width="140" height="16" rx="5" fill="#cbd5e1" stroke="${INK}" stroke-width="4"/>
      <line x1="80" y1="132" x2="86" y2="236" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
      <line x1="110" y1="132" x2="110" y2="236" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
      <line x1="140" y1="132" x2="134" y2="236" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
      <!-- Banana peel -->
      <path d="M148 106 Q168 88 184 108 Q168 104 162 114 Z" fill="#facc15" stroke="${INK}" stroke-width="3"/>
    `,
  },
  {
    id: 'pose_clown_suit',
    label: 'Circus Clown',
    tags: ['humiliating', 'clown', 'fool', 'ridiculous', 'joke'],
    sentiment: 'humiliating',
    headAnchor: { x: 110, y: 58, scale: 0.56, rotation: -4 },
    render: () => `
      <!-- Frilly collar -->
      <path d="M58 100 Q74 84 90 100 Q110 82 130 100 Q146 84 162 100 Q144 122 110 120 Q76 122 58 100 Z"
        fill="#fef08a" stroke="${INK}" stroke-width="4"/>
      <!-- Polka dot jumpsuit -->
      <path d="M58 108 L162 108 L174 218 L46 218 Z" fill="#f43f5e" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="84" cy="144" r="10" fill="#facc15" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="136" cy="142" r="10" fill="#38bdf8" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="110" cy="176" r="11" fill="#4ade80" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="76" cy="192" r="9" fill="#38bdf8" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="144" cy="192" r="9" fill="#facc15" stroke="${INK}" stroke-width="2.5"/>
      <!-- Giant clown shoes -->
      <ellipse cx="72" cy="240" rx="34" ry="15" fill="#2563eb" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="148" cy="240" rx="34" ry="15" fill="#2563eb" stroke="${INK}" stroke-width="4"/>
    `,
  },
  {
    id: 'pose_panicked_run',
    label: 'Fleeing in Panic',
    tags: ['humiliating', 'running', 'coward', 'panic', 'scandal'],
    sentiment: 'humiliating',
    headAnchor: { x: 118, y: 54, scale: 0.54, rotation: 10 },
    render: ({ skin }) => `
      <!-- Motion lines -->
      <line x1="14" y1="110" x2="54" y2="110" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <line x1="8" y1="138" x2="48" y2="138" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <!-- Flailing arms -->
      <path d="M84 106 L34 80 L42 64 L92 94 Z" fill="#475569" stroke="${INK}" stroke-width="4"/>
      <path d="M138 106 L186 78 L194 94 L144 122 Z" fill="#475569" stroke="${INK}" stroke-width="4"/>
      <circle cx="36" cy="70" r="10" fill="${skin.base}" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="192" cy="84" r="10" fill="${skin.base}" stroke="${INK}" stroke-width="3.5"/>
      <!-- Tilted torso -->
      <path d="M84 94 L144 98 L134 182 L74 176 Z" fill="#334155" stroke="${INK}" stroke-width="4.5"/>
      <polygon points="104,96 116,97 100,146 92,144" fill="#ef4444" stroke="${INK}" stroke-width="2.5"/>
      <!-- Running legs -->
      <path d="M82 178 L42 222 L58 236 L100 192 Z" fill="#1e293b" stroke="${INK}" stroke-width="4"/>
      <path d="M122 180 L172 222 L156 238 L108 194 Z" fill="#1e293b" stroke="${INK}" stroke-width="4"/>
      <!-- Sweat drops -->
      <path d="M54 36 Q46 50 54 56 Q62 50 54 36 Z" fill="#38bdf8" stroke="${INK}" stroke-width="2.5"/>
    `,
  },
];
