import { INK } from './palettes.js';

/**
 * Modular Cartoon Portrait Parts (200x200 viewBox)
 * Head center ~ (100, 96). Neck ~ (84..116, 134..168). Shoulders ~ y:154..200.
 * Every part uses the same cartoon ink weight & shading style so any random
 * combination reads as a coherent editorial caricature.
 */

export const headShapes = [
  {
    id: 'head_square',
    label: 'Strongman Square',
    tags: ['strong', 'square', 'leader'],
    render: ({ skin }) => `
      <path d="M56 64 C56 38 144 38 144 64 L142 124 C142 142 124 150 100 150 C76 150 58 142 58 124 Z"
        fill="${skin.base}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M126 52 C140 60 142 114 138 126 C134 139 118 146 102 147 C118 143 130 132 132 114 L133 64 Z"
        fill="${skin.shadow}" opacity="0.45"/>
      <ellipse cx="74" cy="108" rx="9" ry="5" fill="${skin.blush}" opacity="0.35"/>
      <ellipse cx="126" cy="108" rx="9" ry="5" fill="${skin.blush}" opacity="0.35"/>
    `,
  },
  {
    id: 'head_jowly',
    label: 'Jowly Politician',
    tags: ['round', 'pompous'],
    render: ({ skin }) => `
      <path d="M60 66 C60 36 140 36 140 66 C144 90 152 112 146 132 C140 148 122 154 100 154 C78 154 60 148 54 132 C48 112 56 90 60 66 Z"
        fill="${skin.base}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M132 62 C142 94 146 122 136 138 C126 148 112 151 102 151 C118 147 132 134 134 114 Z"
        fill="${skin.shadow}" opacity="0.45"/>
      <path d="M84 141 Q100 148 116 141" fill="none" stroke="${skin.shadow}" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="70" cy="112" rx="10" ry="6" fill="${skin.blush}" opacity="0.42"/>
      <ellipse cx="130" cy="112" rx="10" ry="6" fill="${skin.blush}" opacity="0.42"/>
    `,
  },
  {
    id: 'head_oval',
    label: 'Classic Oval',
    tags: ['balanced', 'media'],
    render: ({ skin }) => `
      <ellipse cx="100" cy="96" rx="41" ry="52" fill="${skin.base}" stroke="${INK}" stroke-width="4"/>
      <path d="M126 56 C139 74 140 116 124 136 C116 144 107 146 100 146 C116 142 128 124 129 94 C130 76 128 64 126 56 Z"
        fill="${skin.shadow}" opacity="0.4"/>
      <ellipse cx="74" cy="108" rx="8" ry="4.5" fill="${skin.blush}" opacity="0.35"/>
      <ellipse cx="126" cy="108" rx="8" ry="4.5" fill="${skin.blush}" opacity="0.35"/>
    `,
  },
  {
    id: 'head_angular',
    label: 'Sharp Schemer',
    tags: ['sharp', 'opposition', 'media'],
    render: ({ skin }) => `
      <path d="M58 64 C60 40 140 40 142 64 L138 108 L116 148 C108 154 92 154 84 148 L62 108 Z"
        fill="${skin.base}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M132 58 L138 106 L114 147 C124 132 130 110 130 82 Z"
        fill="${skin.shadow}" opacity="0.42"/>
      <ellipse cx="75" cy="105" rx="7" ry="4" fill="${skin.blush}" opacity="0.3"/>
      <ellipse cx="125" cy="105" rx="7" ry="4" fill="${skin.blush}" opacity="0.3"/>
    `,
  },
  {
    id: 'head_tall',
    label: 'Long Aristocrat',
    tags: ['tall', 'foreign'],
    render: ({ skin }) => `
      <path d="M62 62 C62 34 138 34 138 62 L136 122 C136 146 118 156 100 156 C82 156 64 146 64 122 Z"
        fill="${skin.base}" stroke="${INK}" stroke-width="4"/>
      <path d="M126 50 C136 66 135 122 128 138 C122 148 112 152 104 153 C118 147 126 134 126 112 Z"
        fill="${skin.shadow}" opacity="0.42"/>
      <ellipse cx="76" cy="106" rx="8" ry="4.5" fill="${skin.blush}" opacity="0.32"/>
      <ellipse cx="124" cy="106" rx="8" ry="4.5" fill="${skin.blush}" opacity="0.32"/>
    `,
  },
  {
    id: 'head_wide',
    label: 'Broad Bruiser',
    tags: ['wide', 'regime'],
    render: ({ skin }) => `
      <rect x="52" y="48" width="96" height="100" rx="34" fill="${skin.base}" stroke="${INK}" stroke-width="4"/>
      <path d="M132 54 C144 64 146 126 134 138 C126 145 114 147 104 147 C122 142 134 132 134 112 Z"
        fill="${skin.shadow}" opacity="0.4"/>
      <ellipse cx="72" cy="108" rx="9" ry="5" fill="${skin.blush}" opacity="0.35"/>
      <ellipse cx="128" cy="108" rx="9" ry="5" fill="${skin.blush}" opacity="0.35"/>
    `,
  },
];

export const ears = [
  {
    id: 'ears_standard',
    label: 'Standard',
    render: ({ skin }) => `
      <ellipse cx="55" cy="98" rx="9" ry="13" fill="${skin.base}" stroke="${INK}" stroke-width="3.5"/>
      <path d="M53 93 Q58 98 53 103" fill="none" stroke="${skin.shadow}" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="145" cy="98" rx="9" ry="13" fill="${skin.base}" stroke="${INK}" stroke-width="3.5"/>
      <path d="M147 93 Q142 98 147 103" fill="none" stroke="${skin.shadow}" stroke-width="2.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'ears_prominent',
    label: 'Prominent',
    render: ({ skin }) => `
      <ellipse cx="51" cy="97" rx="12" ry="15" fill="${skin.base}" stroke="${INK}" stroke-width="3.5"/>
      <path d="M48 91 Q55 97 49 104" fill="none" stroke="${skin.shadow}" stroke-width="2.8" stroke-linecap="round"/>
      <ellipse cx="149" cy="97" rx="12" ry="15" fill="${skin.base}" stroke="${INK}" stroke-width="3.5"/>
      <path d="M152 91 Q145 97 151 104" fill="none" stroke="${skin.shadow}" stroke-width="2.8" stroke-linecap="round"/>
    `,
  },
  {
    id: 'ears_small',
    label: 'Small Neat',
    render: ({ skin }) => `
      <ellipse cx="57" cy="98" rx="7" ry="10" fill="${skin.base}" stroke="${INK}" stroke-width="3.5"/>
      <ellipse cx="143" cy="98" rx="7" ry="10" fill="${skin.base}" stroke="${INK}" stroke-width="3.5"/>
    `,
  },
  {
    id: 'ears_studs',
    label: 'Gold Studs',
    render: ({ skin }) => `
      <ellipse cx="56" cy="97" rx="8" ry="12" fill="${skin.base}" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="56" cy="107" r="3.8" fill="#f6c945" stroke="${INK}" stroke-width="2"/>
      <ellipse cx="144" cy="97" rx="8" ry="12" fill="${skin.base}" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="144" cy="107" r="3.8" fill="#f6c945" stroke="${INK}" stroke-width="2"/>
    `,
  },
];

export const hair = [
  {
    id: 'hair_pompadour',
    label: 'Imperial Pompadour',
    tags: ['pompous', 'leader'],
    render: ({ hairColor }) => `
      <path d="M52 84 C44 50 66 20 110 22 C142 23 158 44 150 72 C146 84 142 90 138 82 C136 62 120 50 96 52 C74 54 62 66 60 84 Z"
        fill="${hairColor.base}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 38 C98 28 128 32 140 46" fill="none" stroke="${hairColor.highlight}" stroke-width="4.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'hair_combover',
    label: 'Wind-Swept Combover',
    tags: ['corrupt', 'leader'],
    render: ({ hairColor }) => `
      <path d="M54 84 C50 56 66 36 96 34 C124 32 152 24 162 42 C164 56 148 64 140 82 C136 62 114 58 84 62 C68 64 60 72 58 86 Z"
        fill="${hairColor.base}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M78 48 C108 42 134 38 152 44" fill="none" stroke="${hairColor.highlight}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M84 56 C110 51 132 50 144 55" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" opacity="0.5"/>
    `,
  },
  {
    id: 'hair_slick_back',
    label: 'Slick Autocrat',
    tags: ['stern', 'regime'],
    render: ({ hairColor }) => `
      <path d="M55 86 C52 48 72 28 100 28 C128 28 148 48 145 86 L138 84 C137 64 124 52 100 50 C76 52 63 64 62 84 Z"
        fill="${hairColor.base}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 44 Q100 34 126 44" fill="none" stroke="${hairColor.highlight}" stroke-width="4" stroke-linecap="round"/>
    `,
  },
  {
    id: 'hair_bob',
    label: 'Power Bob',
    tags: ['media', 'opposition'],
    render: ({ hairColor }) => `
      <path d="M46 124 C42 74 54 32 100 30 C146 32 158 74 154 124 C146 126 140 118 139 102 L138 72 C130 56 112 50 86 58 C68 64 62 72 61 102 C60 118 54 126 46 124 Z"
        fill="${hairColor.base}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M70 46 Q100 36 130 46" fill="none" stroke="${hairColor.highlight}" stroke-width="4" stroke-linecap="round"/>
    `,
  },
  {
    id: 'hair_anchor_part',
    label: 'TV Anchor Helmet',
    tags: ['media', 'polished'],
    render: ({ hairColor }) => `
      <path d="M54 88 C48 46 68 26 102 26 C138 26 152 48 146 88 L138 82 C136 62 126 52 108 54 C92 56 80 48 74 62 C66 64 62 74 61 86 Z"
        fill="${hairColor.base}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M76 42 L84 56" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <path d="M90 38 C110 34 128 38 138 50" fill="none" stroke="${hairColor.highlight}" stroke-width="4" stroke-linecap="round"/>
    `,
  },
  {
    id: 'hair_receding',
    label: 'Receding Crown',
    tags: ['bureaucratic', 'corrupt'],
    render: ({ hairColor }) => `
      <path d="M52 94 C48 76 54 60 64 56 C66 68 62 80 60 92 Z"
        fill="${hairColor.base}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M148 94 C152 76 146 60 136 56 C134 68 138 80 140 92 Z"
        fill="${hairColor.base}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M84 44 C94 36 108 36 116 43" fill="none" stroke="${hairColor.base}" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="90" cy="54" rx="10" ry="4" fill="#ffffff" opacity="0.45"/>
    `,
  },
  {
    id: 'hair_curly_halo',
    label: 'Curly Halo',
    tags: ['opposition', 'media'],
    render: ({ hairColor }) => `
      <path d="M54 88 C38 78 40 54 56 46 C58 28 80 20 100 24 C120 20 142 28 144 46 C160 54 162 78 146 88 C142 74 136 58 122 54 C108 50 92 50 78 54 C64 58 58 74 54 88 Z"
        fill="${hairColor.base}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="76" cy="36" r="6" fill="${hairColor.highlight}" opacity="0.6"/>
      <circle cx="118" cy="36" r="6" fill="${hairColor.highlight}" opacity="0.6"/>
    `,
  },
  {
    id: 'hair_bun',
    label: 'Executive Bun',
    tags: ['diplomat', 'foreign', 'opposition'],
    render: ({ hairColor }) => `
      <circle cx="100" cy="24" r="18" fill="${hairColor.base}" stroke="${INK}" stroke-width="4"/>
      <path d="M55 86 C52 46 72 32 100 32 C128 32 148 46 145 86 L138 82 C134 60 118 52 100 52 C82 52 66 60 62 82 Z"
        fill="${hairColor.base}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M88 20 Q100 14 112 20" fill="none" stroke="${hairColor.highlight}" stroke-width="3.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'hair_bald_dome',
    label: 'Shiny Dome',
    tags: ['strong', 'oligarch'],
    render: () => `
      <ellipse cx="86" cy="56" rx="13" ry="6" transform="rotate(-14 86 56)" fill="#ffffff" opacity="0.55"/>
      <circle cx="104" cy="50" r="3" fill="#ffffff" opacity="0.5"/>
    `,
  },
  {
    id: 'hair_spiky',
    label: 'Tabloid Spikes',
    tags: ['media', 'edgy'],
    render: ({ hairColor }) => `
      <path d="M56 84 L52 54 L68 42 L74 22 L94 36 L110 18 L120 38 L142 28 L140 52 L148 64 L142 84 C134 64 118 52 100 52 C82 52 66 64 56 84 Z"
        fill="${hairColor.base}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    `,
  },
  {
    id: 'hair_silver_mane',
    label: 'Statesman Mane',
    tags: ['foreign', 'leader'],
    render: ({ hairColor }) => `
      <path d="M48 98 C40 60 58 24 100 24 C142 24 160 60 152 98 C144 96 140 88 139 74 C132 54 116 48 100 50 C84 48 68 54 61 74 C60 88 56 96 48 98 Z"
        fill="${hairColor.base}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 44 Q100 32 132 44" fill="none" stroke="${hairColor.highlight}" stroke-width="4.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'hair_fringe',
    label: 'Side-Swept Fringe',
    tags: ['opposition', 'young'],
    render: ({ hairColor }) => `
      <path d="M54 88 C50 44 74 26 104 28 C138 30 150 52 146 88 L138 82 C136 62 126 56 112 64 C96 74 74 68 62 84 Z"
        fill="${hairColor.base}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M74 44 C96 36 122 38 134 50" fill="none" stroke="${hairColor.highlight}" stroke-width="3.5" stroke-linecap="round"/>
    `,
  },
];

export const eyebrows = [
  {
    id: 'brow_stern',
    label: 'Thick Stern',
    render: ({ hairColor }) => `
      <path d="M68 78 L92 84" stroke="${hairColor.base}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M132 78 L108 84" stroke="${hairColor.base}" stroke-width="6.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'brow_arched',
    label: 'Scheming Arch',
    render: ({ hairColor }) => `
      <path d="M68 82 Q80 71 92 80" fill="none" stroke="${hairColor.base}" stroke-width="5" stroke-linecap="round"/>
      <path d="M108 80 Q120 71 132 82" fill="none" stroke="${hairColor.base}" stroke-width="5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'brow_bushy',
    label: 'Caterpillar Bushy',
    render: ({ hairColor }) => `
      <rect x="67" y="75" width="26" height="9" rx="4.5" fill="${hairColor.base}" stroke="${INK}" stroke-width="2"/>
      <rect x="107" y="75" width="26" height="9" rx="4.5" fill="${hairColor.base}" stroke="${INK}" stroke-width="2"/>
    `,
  },
  {
    id: 'brow_skeptical',
    label: 'One-Up Skeptic',
    render: ({ hairColor }) => `
      <path d="M68 82 L92 82" stroke="${hairColor.base}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M108 80 Q120 68 132 76" fill="none" stroke="${hairColor.base}" stroke-width="5.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'brow_soft',
    label: 'Friendly Soft',
    render: ({ hairColor }) => `
      <path d="M70 81 Q80 76 91 80" fill="none" stroke="${hairColor.base}" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M109 80 Q120 76 130 81" fill="none" stroke="${hairColor.base}" stroke-width="4.2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'brow_intense',
    label: 'Furrowed Intense',
    render: ({ hairColor }) => `
      <path d="M66 76 L92 85" stroke="${INK}" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M66 76 L92 85" stroke="${hairColor.base}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M134 76 L108 85" stroke="${INK}" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M134 76 L108 85" stroke="${hairColor.base}" stroke-width="4.5" stroke-linecap="round"/>
    `,
  },
];

export const eyes = [
  {
    id: 'eyes_confident',
    label: 'Sharp Confident',
    render: () => `
      <ellipse cx="81" cy="95" rx="9" ry="7.5" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
      <circle cx="82" cy="95" r="4.2" fill="${INK}"/>
      <circle cx="84" cy="93" r="1.5" fill="#ffffff"/>
      <ellipse cx="119" cy="95" rx="9" ry="7.5" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
      <circle cx="118" cy="95" r="4.2" fill="${INK}"/>
      <circle cx="120" cy="93" r="1.5" fill="#ffffff"/>
    `,
  },
  {
    id: 'eyes_smug',
    label: 'Sleepy Smug',
    render: ({ skin }) => `
      <ellipse cx="81" cy="96" rx="9" ry="7" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
      <circle cx="82" cy="97" r="3.8" fill="${INK}"/>
      <path d="M71 93 L91 93 L91 88 L71 88 Z" fill="${skin.base}"/>
      <path d="M71 93 L91 93" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="119" cy="96" rx="9" ry="7" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
      <circle cx="118" cy="97" r="3.8" fill="${INK}"/>
      <path d="M109 93 L129 93 L129 88 L109 88 Z" fill="${skin.base}"/>
      <path d="M109 93 L129 93" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'eyes_wide',
    label: 'Wide Eager',
    render: () => `
      <circle cx="81" cy="95" r="9.5" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
      <circle cx="82" cy="95" r="4.8" fill="${INK}"/>
      <circle cx="84" cy="92.5" r="1.8" fill="#ffffff"/>
      <circle cx="119" cy="95" r="9.5" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
      <circle cx="118" cy="95" r="4.8" fill="${INK}"/>
      <circle cx="120" cy="92.5" r="1.8" fill="#ffffff"/>
    `,
  },
  {
    id: 'eyes_squint',
    label: 'Suspicious Squint',
    render: () => `
      <path d="M71 96 Q81 90 91 96 Q81 101 71 96 Z" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
      <circle cx="82" cy="96" r="3.2" fill="${INK}"/>
      <path d="M109 96 Q119 90 129 96 Q119 101 109 96 Z" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
      <circle cx="118" cy="96" r="3.2" fill="${INK}"/>
    `,
  },
  {
    id: 'eyes_tired',
    label: 'Late-Night Bags',
    render: ({ skin }) => `
      <ellipse cx="81" cy="95" rx="8.5" ry="7" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
      <circle cx="81" cy="96" r="3.8" fill="${INK}"/>
      <path d="M73 105 Q81 109 89 105" fill="none" stroke="${skin.shadow}" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="119" cy="95" rx="8.5" ry="7" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
      <circle cx="119" cy="96" r="3.8" fill="${INK}"/>
      <path d="M111 105 Q119 109 127 105" fill="none" stroke="${skin.shadow}" stroke-width="2.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'eyes_anchor',
    label: 'Bright Anchor',
    render: () => `
      <ellipse cx="81" cy="95" rx="9" ry="8" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
      <circle cx="82" cy="95" r="4.8" fill="#275c8f"/>
      <circle cx="82" cy="95" r="2.6" fill="${INK}"/>
      <circle cx="84" cy="92.5" r="1.7" fill="#ffffff"/>
      <path d="M70 90 L74 92" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="119" cy="95" rx="9" ry="8" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
      <circle cx="118" cy="95" r="4.8" fill="#275c8f"/>
      <circle cx="118" cy="95" r="2.6" fill="${INK}"/>
      <circle cx="120" cy="92.5" r="1.7" fill="#ffffff"/>
      <path d="M130 90 L126 92" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
    `,
  },
];

export const noses = [
  {
    id: 'nose_aquiline',
    label: 'Aquiline Hawk',
    render: ({ skin }) => `
      <path d="M100 94 L106 112 Q100 116 94 112" fill="${skin.shadow}" fill-opacity="0.35" stroke="${INK}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },
  {
    id: 'nose_bulbous',
    label: 'Bulbous',
    render: ({ skin }) => `
      <ellipse cx="100" cy="110" rx="8.5" ry="6.5" fill="${skin.shadow}" fill-opacity="0.35" stroke="${INK}" stroke-width="3.2"/>
      <path d="M100 95 L100 104" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
    `,
  },
  {
    id: 'nose_button',
    label: 'Button',
    render: () => `
      <path d="M95 109 Q100 115 105 109" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
    `,
  },
  {
    id: 'nose_sharp',
    label: 'Sharp Point',
    render: () => `
      <path d="M100 92 L107 111 L96 112" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },
  {
    id: 'nose_wide',
    label: 'Broad Strong',
    render: ({ skin }) => `
      <path d="M91 111 Q100 118 109 111" fill="${skin.shadow}" fill-opacity="0.35" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="94" cy="110" r="2" fill="${INK}"/>
      <circle cx="106" cy="110" r="2" fill="${INK}"/>
    `,
  },
  {
    id: 'nose_long',
    label: 'Long Aristocrat',
    render: () => `
      <path d="M99 90 L102 114 Q98 117 94 114" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
    `,
  },
];

export const mouths = [
  {
    id: 'mouth_smirk',
    label: 'Smug Smirk',
    render: () => `
      <path d="M84 128 Q102 132 117 123" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M114 120 L119 125" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'mouth_campaign_grin',
    label: 'Campaign Grin',
    render: () => `
      <path d="M80 124 Q100 142 120 124 Z" fill="#ffffff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M84 128 L116 128" stroke="${INK}" stroke-width="1.8" opacity="0.45"/>
    `,
  },
  {
    id: 'mouth_stern',
    label: 'Stern Frown',
    render: () => `
      <path d="M84 132 Q100 124 116 132" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
    `,
  },
  {
    id: 'mouth_pout',
    label: 'Pompous Pout',
    render: () => `
      <ellipse cx="100" cy="129" rx="9" ry="5" fill="#d97573" stroke="${INK}" stroke-width="3"/>
      <path d="M92 129 Q100 126 108 129" fill="none" stroke="${INK}" stroke-width="2"/>
    `,
  },
  {
    id: 'mouth_shout',
    label: 'Rally Shout',
    render: () => `
      <ellipse cx="100" cy="130" rx="13" ry="9" fill="#591922" stroke="${INK}" stroke-width="3.5"/>
      <path d="M90 125 L110 125 L108 129 L92 129 Z" fill="#ffffff"/>
      <ellipse cx="100" cy="135" rx="7" ry="3.2" fill="#e05a6d"/>
    `,
  },
  {
    id: 'mouth_tight',
    label: 'Tight-Lipped',
    render: () => `
      <path d="M86 129 L114 129" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
    `,
  },
  {
    id: 'mouth_warm',
    label: 'Diplomatic Smile',
    render: () => `
      <path d="M83 125 Q100 137 117 125" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>
    `,
  },
];

export const facialHair = [
  { id: 'fh_none', label: 'Clean-Shaven', render: () => '' },
  {
    id: 'fh_walrus',
    label: 'Walrus Mustache',
    render: ({ hairColor }) => `
      <path d="M76 125 C78 114 96 114 100 119 C104 114 122 114 124 125 C120 131 108 128 100 125 C92 128 80 131 76 125 Z"
        fill="${hairColor.base}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    `,
  },
  {
    id: 'fh_handlebar',
    label: 'Handlebar',
    render: ({ hairColor }) => `
      <path d="M70 120 C74 127 90 124 100 119 C110 124 126 127 130 120 C128 129 112 131 100 125 C88 131 72 129 70 120 Z"
        fill="${hairColor.base}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
    `,
  },
  {
    id: 'fh_goatee',
    label: 'Schemer Goatee',
    render: ({ hairColor }) => `
      <path d="M88 137 C90 148 110 148 112 137 L108 148 C104 154 96 154 92 148 Z"
        fill="${hairColor.base}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M86 121 Q100 116 114 121" fill="none" stroke="${hairColor.base}" stroke-width="4" stroke-linecap="round"/>
    `,
  },
  {
    id: 'fh_beard',
    label: 'Full Beard',
    render: ({ hairColor }) => `
      <path d="M62 114 C62 142 78 156 100 156 C122 156 138 142 138 114 C132 126 120 134 100 134 C80 134 68 126 62 114 Z"
        fill="${hairColor.base}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
    `,
  },
  {
    id: 'fh_stubble',
    label: 'Media Stubble',
    render: ({ hairColor }) => `
      <path d="M64 118 C66 142 82 150 100 150 C118 150 134 142 136 118 C128 132 116 138 100 138 C84 138 72 132 64 118 Z"
        fill="${hairColor.base}" opacity="0.28"/>
    `,
  },
  {
    id: 'fh_pencil',
    label: 'Pencil Mustache',
    render: ({ hairColor }) => `
      <path d="M82 121 Q91 118 99 121 M101 121 Q109 118 118 121" fill="none" stroke="${hairColor.base}" stroke-width="3.2" stroke-linecap="round"/>
    `,
  },
];

export const accessories = [
  { id: 'acc_none', label: 'None', render: () => '' },
  {
    id: 'acc_aviators',
    label: 'Dictator Aviators',
    tags: ['leader', 'regime'],
    render: () => `
      <path d="M64 89 L94 89 L91 104 C89 109 70 109 67 103 Z" fill="#1e293b" stroke="#f5c542" stroke-width="3.2"/>
      <path d="M106 89 L136 89 L133 103 C130 109 111 109 109 104 Z" fill="#1e293b" stroke="#f5c542" stroke-width="3.2"/>
      <line x1="94" y1="92" x2="106" y2="92" stroke="#f5c542" stroke-width="3"/>
      <line x1="70" y1="94" x2="78" y2="102" stroke="#ffffff" stroke-width="2" opacity="0.45"/>
      <line x1="112" y1="94" x2="120" y2="102" stroke="#ffffff" stroke-width="2" opacity="0.45"/>
    `,
  },
  {
    id: 'acc_round_glasses',
    label: 'Policy Spectacles',
    tags: ['opposition', 'foreign'],
    render: () => `
      <circle cx="81" cy="95" r="13" fill="#ffffff" fill-opacity="0.18" stroke="${INK}" stroke-width="3.2"/>
      <circle cx="119" cy="95" r="13" fill="#ffffff" fill-opacity="0.18" stroke="${INK}" stroke-width="3.2"/>
      <line x1="94" y1="95" x2="106" y2="95" stroke="${INK}" stroke-width="3"/>
      <line x1="58" y1="94" x2="68" y2="95" stroke="${INK}" stroke-width="3"/>
      <line x1="132" y1="95" x2="142" y2="94" stroke="${INK}" stroke-width="3"/>
    `,
  },
  {
    id: 'acc_tv_glasses',
    label: 'Thick-Rim Pundit',
    tags: ['media', 'opposition'],
    render: () => `
      <rect x="65" y="85" width="30" height="20" rx="5" fill="#ffffff" fill-opacity="0.16" stroke="${INK}" stroke-width="4.2"/>
      <rect x="105" y="85" width="30" height="20" rx="5" fill="#ffffff" fill-opacity="0.16" stroke="${INK}" stroke-width="4.2"/>
      <line x1="95" y1="93" x2="105" y2="93" stroke="${INK}" stroke-width="4"/>
    `,
  },
  {
    id: 'acc_monocle',
    label: 'Oligarch Monocle',
    tags: ['corrupt', 'foreign'],
    render: () => `
      <circle cx="119" cy="95" r="13.5" fill="#fef08a" fill-opacity="0.22" stroke="#eab308" stroke-width="3.2"/>
      <path d="M132 100 Q138 122 134 146" fill="none" stroke="#eab308" stroke-width="2.2" stroke-dasharray="3 2"/>
    `,
  },
  {
    id: 'acc_earpiece',
    label: 'Broadcast Earpiece',
    tags: ['media', 'regime'],
    render: () => `
      <circle cx="145" cy="100" r="4.5" fill="#f8fafc" stroke="${INK}" stroke-width="2.5"/>
      <path d="M145 104 Q152 118 142 136 Q136 146 138 158" fill="none" stroke="#94a3b8" stroke-width="2.8" stroke-linecap="round"/>
    `,
  },
  {
    id: 'acc_general_cap',
    label: 'Supreme Peak Cap',
    tags: ['leader', 'regime'],
    render: ({ suit }) => `
      <path d="M46 58 L56 26 Q100 14 144 26 L154 58 Z" fill="${suit.primary}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M54 56 Q100 48 146 56 L142 66 Q100 58 58 66 Z" fill="${INK}"/>
      <rect x="54" y="50" width="92" height="7" fill="${suit.accent}" stroke="${INK}" stroke-width="2"/>
      <polygon points="100,28 104,37 114,37 106,43 109,52 100,46 91,52 94,43 86,37 96,37" fill="#f6c945" stroke="${INK}" stroke-width="2"/>
    `,
  },
  {
    id: 'acc_beret',
    label: 'Revolutionary Beret',
    tags: ['foreign', 'opposition'],
    render: ({ suit }) => `
      <path d="M48 64 C44 36 86 20 132 30 C154 35 162 50 148 62 C124 54 78 54 48 64 Z"
        fill="${suit.accent}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="118" cy="44" r="5" fill="#f6c945" stroke="${INK}" stroke-width="2"/>
    `,
  },
];

export const outfits = [
  {
    id: 'outfit_military',
    label: 'Medal Uniform',
    tags: ['leader', 'regime'],
    render: ({ suit }) => `
      <path d="M26 204 C30 166 56 154 100 154 C144 154 170 166 174 204 Z" fill="${suit.primary}" stroke="${INK}" stroke-width="4"/>
      <rect x="38" y="156" width="24" height="10" rx="3" fill="#f6c945" stroke="${INK}" stroke-width="2.5"/>
      <rect x="138" y="156" width="24" height="10" rx="3" fill="#f6c945" stroke="${INK}" stroke-width="2.5"/>
      <path d="M84 154 L100 180 L116 154" fill="${suit.secondary}" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="66" cy="184" r="6" fill="#f6c945" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="80" cy="184" r="6" fill="#ef4444" stroke="${INK}" stroke-width="2.2"/>
      <rect x="118" y="176" width="22" height="10" fill="#f6c945" stroke="${INK}" stroke-width="2"/>
    `,
  },
  {
    id: 'outfit_power_suit',
    label: 'Power Suit & Tie',
    tags: ['leader', 'regime', 'foreign'],
    render: ({ suit }) => `
      <path d="M26 204 C30 166 56 154 100 154 C144 154 170 166 174 204 Z" fill="${suit.primary}" stroke="${INK}" stroke-width="4"/>
      <polygon points="84,154 100,192 116,154" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
      <polygon points="95,162 105,162 108,204 92,204" fill="${suit.accent}" stroke="${INK}" stroke-width="2.8"/>
      <polygon points="94,154 106,154 103,164 97,164" fill="${suit.accent}" stroke="${INK}" stroke-width="2.5"/>
      <polygon points="74,156 92,190 78,194 64,164" fill="${suit.secondary}" stroke="${INK}" stroke-width="2.5"/>
      <polygon points="126,156 108,190 122,194 136,164" fill="${suit.secondary}" stroke="${INK}" stroke-width="2.5"/>
    `,
  },
  {
    id: 'outfit_tv_blazer',
    label: 'Broadcast Blazer',
    tags: ['media'],
    render: ({ suit }) => `
      <path d="M28 204 C34 166 60 154 100 154 C140 154 166 166 172 204 Z" fill="${suit.primary}" stroke="${INK}" stroke-width="4"/>
      <path d="M82 154 L100 186 L118 154 Z" fill="#f8fafc" stroke="${INK}" stroke-width="3"/>
      <circle cx="100" cy="186" r="4" fill="${suit.accent}" stroke="${INK}" stroke-width="2"/>
      <rect x="122" y="176" width="18" height="7" rx="2" fill="${suit.accent}" stroke="${INK}" stroke-width="2"/>
    `,
  },
  {
    id: 'outfit_turtleneck',
    label: 'Reformist Turtleneck',
    tags: ['opposition', 'media'],
    render: ({ suit }) => `
      <path d="M28 204 C34 166 60 154 100 154 C140 154 166 166 172 204 Z" fill="${suit.primary}" stroke="${INK}" stroke-width="4"/>
      <rect x="80" y="146" width="40" height="18" rx="6" fill="${suit.secondary}" stroke="${INK}" stroke-width="3.5"/>
      <path d="M48 172 L56 204 M152 172 L144 204" stroke="${suit.secondary}" stroke-width="3"/>
    `,
  },
  {
    id: 'outfit_sash',
    label: 'Presidential Sash',
    tags: ['foreign', 'leader'],
    render: ({ suit }) => `
      <path d="M26 204 C30 166 56 154 100 154 C144 154 170 166 174 204 Z" fill="${suit.primary}" stroke="${INK}" stroke-width="4"/>
      <polygon points="84,154 100,186 116,154" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
      <polygon points="134,158 152,166 86,204 62,204" fill="${suit.accent}" stroke="${INK}" stroke-width="3"/>
      <circle cx="116" cy="184" r="8" fill="#f6c945" stroke="${INK}" stroke-width="2.5"/>
    `,
  },
  {
    id: 'outfit_fur_coat',
    label: 'Oligarch Fur Collar',
    tags: ['foreign', 'regime'],
    render: ({ suit }) => `
      <path d="M22 204 C28 164 56 154 100 154 C144 154 172 164 178 204 Z" fill="${suit.primary}" stroke="${INK}" stroke-width="4"/>
      <path d="M58 158 C72 146 128 146 142 158 C148 176 128 188 100 184 C72 188 52 176 58 158 Z"
        fill="#d6ccc2" stroke="${INK}" stroke-width="3.5"/>
      <path d="M84 162 L100 186 L116 162 Z" fill="${suit.secondary}" stroke="${INK}" stroke-width="3"/>
    `,
  },
  {
    id: 'outfit_trench',
    label: 'Press Trenchcoat',
    tags: ['media', 'opposition'],
    render: ({ suit }) => `
      <path d="M26 204 C32 166 58 154 100 154 C142 154 168 166 174 204 Z" fill="#c2a77d" stroke="${INK}" stroke-width="4"/>
      <polygon points="84,154 100,188 116,154" fill="${suit.primary}" stroke="${INK}" stroke-width="3"/>
      <polygon points="62,158 84,154 90,192 56,184" fill="#a88c62" stroke="${INK}" stroke-width="3"/>
      <polygon points="138,158 116,154 110,192 144,184" fill="#a88c62" stroke="${INK}" stroke-width="3"/>
    `,
  },
];
