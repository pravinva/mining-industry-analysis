// Inline SVG schematic cross-sections (not to scale).
const T = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" fill="${o.fill || "#1b2a20"}" font-size="${o.size || 12}" font-family="Inter, sans-serif" text-anchor="${o.anchor || "start"}" font-weight="${o.weight || 500}">${s}</text>`;
const SKY = "#e3f1f7", GROUND = "#d8b48a", GROUND2 = "#c29a6e", ORE = "#c2410c";

const DIAGRAMS = {
  open: `<svg viewBox="0 0 600 300">
    <rect width="600" height="300" fill="${SKY}"/>
    <rect y="70" width="600" height="230" fill="${GROUND}"/>
    <ellipse cx="300" cy="215" rx="165" ry="60" fill="${ORE}" opacity=".9"/>
    <path d="M90 70 V95 H125 V120 H160 V145 H195 V170 H405 V145 H440 V120 H475 V95 H510 V70 Z" fill="${SKY}"/>
    <path d="M195 170 L245 145 L400 145 L440 120 L475 95 L510 70" stroke="#ca8a04" stroke-width="2" stroke-dasharray="6 5" fill="none"/>
    <polygon points="525,70 545,40 590,40 600,70" fill="${GROUND2}"/>
    <rect x="20" y="48" width="34" height="22" fill="#64748b"/><rect x="54" y="60" width="36" height="4" fill="#94a3b8"/>
    <g><rect x="446" y="109" width="24" height="10" rx="2" fill="#ca8a04"/><circle cx="451" cy="121" r="3" fill="#111"/><circle cx="465" cy="121" r="3" fill="#111"/></g>
    <g><rect x="250" y="155" width="26" height="14" fill="#f97316"/><line x1="276" y1="158" x2="300" y2="146" stroke="#f97316" stroke-width="3"/><rect x="298" y="144" width="10" height="10" fill="#f97316"/></g>
    <g stroke="#ef4444" stroke-width="1.5"><line x1="330" y1="170" x2="330" y2="185"/><line x1="345" y1="170" x2="345" y2="185"/><line x1="360" y1="170" x2="360" y2="185"/></g>
    ${T(300, 260, "Ore body", { anchor: "middle", weight: 700 })}
    ${T(130, 90, "Benches", { size: 11 })}
    ${T(480, 140, "Haul ramp", { size: 11, fill: "#ca8a04" })}
    ${T(555, 32, "Waste dump", { size: 11, anchor: "middle" })}
    ${T(20, 40, "Primary crusher → conveyor", { size: 11 })}
    ${T(232, 140, "Shovel / excavator", { size: 11 })}
    ${T(322, 200, "Blast holes", { size: 10, fill: "#b91c1c" })}
    ${T(440, 104, "Haul truck", { size: 10 })}
  </svg>`,

  strip: `<svg viewBox="0 0 600 300">
    <rect width="600" height="300" fill="${SKY}"/>
    <rect y="70" width="600" height="230" fill="${GROUND}"/>
    <rect x="400" y="170" width="200" height="25" fill="#111827"/>
    <rect x="330" y="70" width="70" height="125" fill="${SKY}"/>
    <rect x="330" y="170" width="70" height="25" fill="#111827" opacity=".5"/>
    <polygon points="190,195 260,95 330,195" fill="${GROUND2}"/>
    <polygon points="60,195 130,105 200,195" fill="${GROUND2}"/>
    <polygon points="0,195 0,115 70,195" fill="${GROUND2}"/>
    <path d="M0 118 Q60 100 130 108 L200 195" fill="none" stroke="#22c55e" stroke-width="5"/>
    <g><rect x="415" y="52" width="46" height="18" fill="#f97316"/><line x1="430" y1="52" x2="345" y2="22" stroke="#f97316" stroke-width="3"/><line x1="345" y1="22" x2="355" y2="150" stroke="#64748b" stroke-width="1"/><rect x="347" y="148" width="16" height="10" fill="#f97316"/></g>
    ${T(500, 186, "Coal seam", { weight: 700, fill: "#ffffff" })}
    ${T(500, 120, "Overburden", {})}
    ${T(412, 44, "Dragline", { size: 11 })}
    ${T(405, 100, "Highwall", { size: 11 })}
    ${T(205, 220, "Spoil cast into previous strip", { size: 11 })}
    ${T(10, 92, "Rehabilitated", { size: 11, fill: "#15803d" })}
    ${T(300, 290, "← direction of strip advance", { size: 11, anchor: "middle", fill: "#5b6b60" })}
  </svg>`,

  cave: `<svg viewBox="0 0 600 300">
    <defs><pattern id="rub" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#9a3412"/><polygon points="2,3 8,1 11,6 6,10" fill="#c2410c"/><polygon points="9,9 13,11 11,14 7,13" fill="#7c2d12"/></pattern></defs>
    <rect width="600" height="300" fill="${SKY}"/>
    <path d="M0 60 H210 Q300 110 390 60 H600 V300 H0 Z" fill="${GROUND}"/>
    <polygon points="210,105 390,105 410,230 190,230" fill="url(#rub)"/>
    <path d="M215 62 Q300 110 385 62 L390 105 H210 Z" fill="url(#rub)" opacity=".8"/>
    <polygon points="190,230 410,230 420,250 180,250" fill="${ORE}"/>
    <line x1="180" y1="230" x2="420" y2="230" stroke="#a16207" stroke-width="2"/>
    <line x1="170" y1="262" x2="470" y2="262" stroke="#1b2a20" stroke-width="3"/>
    ${[200, 240, 280, 320, 360, 400].map((x) => `<path d="M${x - 14} 250 L${x} 262 L${x + 14} 250" fill="none" stroke="#ca8a04" stroke-width="2"/>`).join("")}
    <path d="M70 60 L150 120 L80 170 L160 220 L170 262" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="7 4"/>
    <rect x="465" y="60" width="12" height="210" fill="#334155"/><path d="M455 60 L471 20 L487 60" fill="none" stroke="#64748b" stroke-width="2"/>
    ${T(300, 170, "Caved ore column", { anchor: "middle", weight: 700 })}
    ${T(300, 80, "Subsidence zone", { anchor: "middle", size: 11 })}
    ${T(425, 228, "Undercut level", { size: 11, fill: "#a16207" })}
    ${T(300, 285, "Extraction level · drawpoints · autonomous loaders", { anchor: "middle", size: 11 })}
    ${T(20, 50, "Decline", { size: 11 })}
    ${T(490, 40, "Hoisting shaft", { size: 11 })}
  </svg>`,

  stope: `<svg viewBox="0 0 600 300">
    <rect width="600" height="300" fill="${SKY}"/>
    <rect y="50" width="600" height="250" fill="${GROUND}"/>
    <polygon points="300,60 360,60 420,290 360,290" fill="${ORE}"/>
    ${[110, 160, 210, 260].map((y) => `<line x1="140" y1="${y}" x2="470" y2="${y}" stroke="#64748b" stroke-width="3"/>`).join("")}
    <polygon points="327,110 387,110 400,160 340,160" fill="#64748b"/>
    <polygon points="340,160 400,160 413,210 353,210" fill="${SKY}"/>
    <path d="M120 50 C60 80 60 100 140 110 C220 120 220 150 140 160 C60 170 60 200 140 210 C220 220 220 250 140 260" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="7 4"/>
    <g><rect x="230" y="200" width="26" height="10" fill="#ca8a04"/><rect x="254" y="203" width="8" height="5" fill="#ca8a04"/></g>
    ${T(350, 140, "Paste-filled", { size: 10, anchor: "middle" })}
    ${T(376, 190, "Open stope", { size: 10, anchor: "middle" })}
    ${T(395, 280, "Ore lens", { weight: 700 })}
    ${T(480, 114, "Levels (25–40 m)", { size: 11 })}
    ${T(20, 40, "Spiral decline from portal", { size: 11 })}
    ${T(210, 196, "Loader (tele-remote)", { size: 10 })}
  </svg>`,

  longwall: `<svg viewBox="0 0 600 300">
    <rect width="600" height="300" fill="${SKY}"/>
    <rect x="40" y="30" width="40" height="240" fill="#9fb8c8"/>
    <rect x="80" y="60" width="480" height="18" fill="#9fb8c8"/>
    <rect x="80" y="222" width="480" height="18" fill="#9fb8c8"/>
    <defs><pattern id="goaf" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#475569" stroke-width="3"/></pattern></defs>
    <rect x="380" y="78" width="180" height="144" fill="url(#goaf)"/>
    ${Array.from({ length: 14 }, (_, i) => `<rect x="368" y="${80 + i * 10}" width="12" height="8" fill="#ca8a04"/>`).join("")}
    <rect x="356" y="140" width="10" height="26" fill="#ef4444"/>
    <line x1="80" y1="231" x2="370" y2="231" stroke="#f97316" stroke-width="3"/>
    ${T(470, 155, "Goaf (caved)", { anchor: "middle", weight: 700 })}
    ${T(225, 155, "Coal panel (to be mined)", { anchor: "middle" })}
    ${T(392, 100, "Shields", { size: 11, fill: "#ca8a04" })}
    ${T(292, 136, "Shearer", { size: 11, fill: "#b91c1c" })}
    ${T(100, 54, "Tailgate", { size: 11 })}
    ${T(100, 260, "Maingate + conveyor →", { size: 11, fill: "#9a3412" })}
    ${T(48, 290, "Mains", { size: 11 })}
    ${T(260, 20, "← Retreat direction (plan view)", { size: 11, anchor: "middle", fill: "#5b6b60" })}
  </svg>`,

  isr: `<svg viewBox="0 0 600 300">
    <rect width="600" height="300" fill="${SKY}"/>
    <rect y="70" width="600" height="230" fill="${GROUND}"/>
    <rect y="150" width="600" height="20" fill="#78716c"/>
    <rect y="170" width="600" height="60" fill="#d6b98c"/>
    <rect y="230" width="600" height="20" fill="#78716c"/>
    <ellipse cx="300" cy="200" rx="170" ry="22" fill="#bef264" opacity=".55"/>
    ${[160, 300, 440].map((x) => `<line x1="${x}" y1="55" x2="${x}" y2="215" stroke="#3b82f6" stroke-width="4"/><polygon points="${x - 6},55 ${x + 6},55 ${x},45" fill="#3b82f6"/>`).join("")}
    ${[230, 370].map((x) => `<line x1="${x}" y1="55" x2="${x}" y2="215" stroke="#22c55e" stroke-width="4"/>`).join("")}
    ${[[160, 230], [300, 230], [300, 370], [440, 370]].map(([a, b]) => { const d = b > a ? 1 : -1; return `<path d="M${a + d * 8} 205 Q${(a + b) / 2} 190 ${b - d * 8} 205" fill="none" stroke="#a16207" stroke-width="2" marker-end="url(#ah)"/>`; }).join("")}
    <defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#a16207"/></marker></defs>
    <rect x="500" y="40" width="80" height="30" fill="#64748b"/>
    ${T(540, 32, "Processing plant", { size: 11, anchor: "middle" })}
    ${T(20, 165, "Clay aquitard", { size: 11 })}
    ${T(20, 205, "Uranium-bearing sand aquifer", { size: 11, weight: 700, fill: "#1a1206" })}
    ${T(160, 38, "Injection wells (lixiviant)", { size: 11, fill: "#3b82f6", anchor: "middle" })}
    ${T(370, 38, "Recovery wells", { size: 11, fill: "#15803d", anchor: "middle" })}
  </svg>`,

  dredge: `<svg viewBox="0 0 600 300">
    <rect width="600" height="300" fill="${SKY}"/>
    <path d="M0 110 Q80 70 160 105 T320 100 T480 95 T600 105 V300 H0 Z" fill="#d6b98c"/>
    <rect x="140" y="140" width="300" height="60" fill="#1e40af" opacity=".85"/>
    <rect x="140" y="200" width="300" height="100" fill="#d6b98c"/>
    <rect x="160" y="190" width="260" height="14" fill="#111827" opacity=".35"/>
    <g><rect x="190" y="124" width="60" height="18" fill="#f97316"/><line x1="190" y1="135" x2="160" y2="190" stroke="#f97316" stroke-width="4"/></g>
    <g><rect x="300" y="118" width="80" height="24" fill="#64748b"/><line x1="250" y1="133" x2="300" y2="133" stroke="#1b2a20" stroke-width="2"/></g>
    <path d="M380 130 Q430 120 470 150" stroke="#a16207" stroke-width="2" fill="none" stroke-dasharray="5 4"/>
    ${T(220, 118, "Dredge", { size: 11, anchor: "middle" })}
    ${T(340, 112, "Wet concentrator (spirals)", { size: 11, anchor: "middle" })}
    ${T(290, 250, "Heavy mineral sands (ilmenite, rutile, zircon)", { size: 11, anchor: "middle", weight: 700, fill: "#1a1206" })}
    ${T(470, 175, "Tailings returned → rehab", { size: 11, fill: "#a16207" })}
    ${T(290, 175, "Dredge pond", { anchor: "middle" })}
    ${T(150, 30, "← Pond advances through the dune", { size: 11, fill: "#5b6b60" })}
  </svg>`,
};
