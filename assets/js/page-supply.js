const VALUE_CHAINS = {
  "Iron ore": [["Mine", "AU"], ["Crush & blend", "AU"], ["Rail & port", "AU"], ["Ironmaking (BF / DRI)", "OFF"], ["Steelmaking", "OFF"], ["Steel products", "OFF"]],
  "Met coal": [["Mine (dragline / longwall)", "AU"], ["Coal prep plant (CHPP)", "AU"], ["Rail & port", "AU"], ["Coke ovens", "OFF"], ["Blast furnace steel", "OFF"], ["Steel products", "OFF"]],
  Lithium: [["Spodumene mine", "AU"], ["Concentrate (SC6)", "AU"], ["Hydroxide refining", "MIX", "Mostly China; Kwinana & Kemerton in WA"], ["Cathode (NMC / LFP)", "OFF"], ["Battery cells", "OFF"], ["EVs & storage", "OFF"]],
  Copper: [["Mine", "AU"], ["Concentrator", "AU"], ["Smelter", "MIX", "Olympic Dam & Mount Isa in AU, rest offshore"], ["Refinery (cathode)", "MIX", "Olympic Dam, Townsville"], ["Rod, wire, tube", "OFF"], ["Grids, EVs, buildings", "OFF"]],
  Gold: [["Mine", "AU"], ["CIL processing", "AU"], ["Doré", "AU"], ["Refining (Perth Mint, ABC)", "AU"], ["Bullion & coins", "MIX"], ["Jewellery, central banks, tech", "OFF"]],
  "Bauxite → Aluminium": [["Bauxite mine", "AU"], ["Alumina refinery", "AU", "Australia is the #1 alumina exporter"], ["Smelter", "MIX", "Tomago, Boyne, Bell Bay, Portland"], ["Semi-fabrication", "OFF"], ["Packaging, autos, aero", "OFF"]],
  "Rare earths": [["Mine (Mt Weld)", "AU"], ["Concentrate", "AU"], ["Cracking & leaching", "AU", "Kalgoorlie"], ["Separation to oxides", "MIX", "Malaysia (Lynas); Eneabba under construction"], ["Metal & alloy", "OFF"], ["Permanent magnets", "OFF", "Japan, China; US emerging"]],
  LNG: [["Offshore gas fields", "AU"], ["Pipelines", "AU"], ["Liquefaction", "AU"], ["LNG carriers", "OFF"], ["Regasification", "OFF"], ["Power & industry", "OFF", "Japan, China, Korea, Taiwan"]],
};

const SUPPLIERS = [
  ["🚜", "OEMs & dealers", "Caterpillar (WesTrac, Hastings Deering), Komatsu, Liebherr, Hitachi, Sandvik, Epiroc"],
  ["🏗️", "Mining contractors", "Thiess, Macmahon, Perenti (Barminco), NRW, MACA, Byrnecut, BGC Contracting"],
  ["💥", "Explosives", "Orica, Dyno Nobel, Enaex/Downer, AECI"],
  ["⛽", "Fuel & energy", "Ampol, BP, Viva Energy; gas (APA, Woodside); renewables PPAs"],
  ["🛞", "Tyres & consumables", "Bridgestone, Michelin; grinding media (Moly-Cop); conveyor belts (Fenner)"],
  ["🧪", "Reagents", "Cyanide (Australian Gold Reagents), sulphuric acid, lime, flotation reagents"],
  ["🏕️", "Camps & FIFO", "Civeo, Sodexo, ESS/Compass; Qantas, Virgin, Alliance and Nexus charters"],
  ["💻", "Technology & engineering", "Hexagon, ABB, Siemens, Emerson, Wabtec; EPCM: Worley, Fluor, GHD, Lycopodium"],
];

const RISKS = [
  ["Customer concentration", "~84% of iron ore and ~95% of spodumene go to China; property-sector weakness weighs on demand.", "High", "Diversify to India and SE Asia; green iron; downstream processing"],
  ["Cyclones & weather", "Pilbara cyclones regularly close Port Hedland and Dampier; Queensland floods hit coal rail.", "High", "Stockpile buffers, port resilience, multi-port options"],
  ["Single-line rail failures", "Derailments on heavy-haul lines halt exports from whole hubs.", "Medium", "Autonomous rail monitoring, wayside sensors, predictive maintenance"],
  ["Liquid fuel security", "Australia imports ~90% of liquid fuels; mining is among the largest diesel users.", "Medium", "Electrification, renewables, strategic fuel reserves"],
  ["Skills shortages", "Mining engineers, trades and electricians are scarce, driving wage inflation and project delays.", "High", "Automation, graduate pipelines, migration"],
  ["Price volatility", "Lithium and nickel collapses in 2023–24 led to closures and care-and-maintenance.", "High", "Cost-curve position, offtake contracts, government incentives"],
  ["Geopolitics & trade", "China's informal ban on Australian coal (2020–23); critical-minerals export controls.", "Medium", "Allied offtake (US, Japan, Korea, EU), critical-minerals frameworks"],
  ["New supply competition", "Simandou (Guinea) high-grade iron ore ramps from 2025–26.", "Medium", "Lower cost, product quality, decarbonised iron"],
  ["Social licence & heritage", "Juukan Gorge (2020) reshaped cultural heritage law and community expectations.", "High", "Co-management agreements with Traditional Owners"],
  ["Carbon border measures", "EU CBAM and customer Scope 3 targets pressure coal and steel-chain emissions.", "Medium", "Magnetite / DRI, green steel partnerships"],
];

document.addEventListener("DOMContentLoaded", () => {
  // Rail & ports
  const map = makeMap("scMap", { center: AU_CENTER, zoom: 4, minZoom: 3 });
  MINES.forEach((m) => mineMarker(m, 4).bindPopup(minePopup(m)).addTo(map));
  RAIL.forEach((r) => L.polyline(r.path, { color: r.color, weight: 4, opacity: 0.9, dashArray: r.dash || null }).bindTooltip(r.name, { sticky: true }).addTo(map));
  const vol = (p) => { const m = p.volume.match(/(\d+)/); return m ? +m[1] : 8; };
  PORTS.forEach((p) => {
    L.circleMarker([p.lat, p.lng], { radius: 5 + Math.sqrt(vol(p)) * 1.3, color: "#0ea5e9", weight: 2, fillColor: "#0ea5e9", fillOpacity: 0.25 })
      .bindPopup(`<b>⚓ ${p.name}</b><br>${p.volume ? `<span class="muted">Throughput:</span> ${p.volume}<br>` : ""}${p.commodities.map((k) => `<span style="color:${COMMODITIES[k].color}">●</span> ${COMMODITIES[k].label}`).join(" ")}<br>${p.note}`)
      .bindTooltip(p.name, { direction: "top" })
      .addTo(map);
  });
  LNG.forEach((g) => L.circleMarker([g.lat, g.lng], { radius: 7, color: "#1b2a20", fillColor: COMMODITIES.lng.color, fillOpacity: 0.9, weight: 1.5 }).bindPopup(`<b>🔥 ${g.name}</b><br>${g.owners}<br>${g.capacity}`).addTo(map));
  const lg = L.control({ position: "bottomleft" });
  lg.onAdd = () => {
    const d = L.DomUtil.create("div", "legend");
    d.innerHTML = `<div><span class="ln" style="background:#f97316"></span>BHP rail</div><div><span class="ln" style="background:#ef4444"></span>Rio Tinto (AutoHaul)</div><div><span class="ln" style="background:#38bdf8"></span>Fortescue</div><div><span class="ln" style="background:#ca8a04"></span>Roy Hill</div><div><span class="ln" style="background:#a855f7"></span>MinRes haul road</div><div><span class="ln" style="background:#64748b"></span>Coal chains (Aurizon/ARTC)</div><div><span class="ln" style="background:#3b82f6"></span>Mount Isa line</div><div><span class="dot" style="background:transparent;border:2px solid #0ea5e9"></span>Port (sized by volume)</div>`;
    return d;
  };
  lg.addTo(map);
  map.fitBounds([[-43, 112], [-10, 154]]);

  // Value chains
  const names = Object.keys(VALUE_CHAINS);
  $("#vcTabs").innerHTML = names.map((n, i) => `<div class="tab ${i ? "" : "active"}" data-n="${n}">${n}</div>`).join("");
  const tag = { AU: ["#22c55e", "In Australia"], OFF: ["#64748b", "Offshore"], MIX: ["#f5b700", "Partly in Australia"] };
  const showVc = (n) => {
    $$("#vcTabs .tab").forEach((t) => t.classList.toggle("active", t.dataset.n === n));
    const steps = VALUE_CHAINS[n];
    const au = steps.filter((s) => s[1] === "AU").length;
    $("#vcBody").innerHTML = `<div class="flow">${steps.map(([t, w, d], i) => `${i ? '<div class="arrow"></div>' : ""}<div class="step" style="border-color:${tag[w][0]}"><div class="badge" style="color:${tag[w][0]};border-color:${tag[w][0]}">${tag[w][1]}</div><div class="t" style="margin-top:8px">${t}</div><div class="d">${d || ""}</div></div>`).join("")}</div>
      <div class="pill-row" style="margin-top:6px">${Object.values(tag).map(([c, l]) => `<span class="chip" style="cursor:default"><span class="dot" style="background:${c}"></span>${l}</span>`).join("")}<span class="muted" style="margin-left:auto">${au} of ${steps.length} stages fully onshore</span></div>`;
  };
  $$("#vcTabs .tab").forEach((t) => t.addEventListener("click", () => showVc(t.dataset.n)));
  showVc(names[0]);

  // Sea lanes
  const sea = makeMap("seaMap", { center: [5, 125], zoom: 3, minZoom: 2 });
  const hubs = {
    China: [36.07, 120.38], Japan: [35.93, 140.69], Korea: [36.02, 129.36], Taiwan: [22.6, 120.28], India: [20.27, 86.67], Shanghai: [31.0, 122.2],
  };
  const west = [[-20.31, 118.58], [-12, 116.5], [-8.8, 115.75], [-3, 118.0], [1.5, 119.3], [4, 122], [4.6, 126.6], [10, 129], [20, 125.5]];
  const east = [[-23.84, 151.25], [-16, 152], [-11.2, 152.1], [-8, 151.8], [-4.3, 152.7], [0, 150], [10, 140], [20, 135]];
  const newc = [[-32.92, 151.79], [-25, 155], [-16, 152]];
  const lanes = [
    { n: "Iron ore → China", c: "iron", w: 7, p: [...west, [26, 124], [31, 123.5], hubs.China] },
    { n: "Iron ore → Japan", c: "iron", w: 3, p: [...west, [30, 132], [34.3, 139.2], [35.6, 141.0], hubs.Japan] },
    { n: "Iron ore → Korea", c: "iron", w: 3, p: [...west, [26, 124], [32.5, 127.5], [34.6, 129.0], hubs.Korea] },
    { n: "Spodumene → China", c: "lithium", w: 2, p: [[-20.31, 118.58], [-12, 117], [-8.8, 115.9], [-3, 118.2], [1.5, 119.5], [4, 122.2], [4.6, 126.8], [10, 129.2], [20, 125.7], [26, 124.2], [31, 123.7], hubs.Shanghai] },
    { n: "LNG (NWS) → Japan", c: "lng", w: 3, p: [[-20.6, 116.78], [-12, 116], [-8.8, 115.6], [-3, 117.8], [1.5, 119.1], [4, 121.8], [4.6, 126.4], [10, 128.8], [20, 125.3], [30, 131.8], [34.3, 139], [35.6, 140.8], hubs.Japan] },
    { n: "Thermal coal (Newcastle) → Japan", c: "coal", w: 5, p: [...newc, ...east.slice(1), [30, 136], [34.3, 139.4], [35.6, 141.0], hubs.Japan] },
    { n: "Thermal coal (Newcastle) → Taiwan", c: "coal", w: 3, p: [...newc, ...east.slice(1), [20.5, 122], hubs.Taiwan] },
    { n: "Coal → Korea", c: "coal", w: 3, p: [...newc, ...east.slice(1), [28, 130], [32.5, 128.5], [34.6, 129.0], hubs.Korea] },
    { n: "Met coal (Hay Point) → India", c: "coal", w: 4, p: [[-21.28, 149.3], [-17, 149], [-11.5, 144], [-10.4, 142], [-11, 128], [-13, 115], [-5, 95], [6, 88], hubs.India] },
    { n: "LNG (Gladstone) → China", c: "lng", w: 3, p: [...east, [26, 126], [31, 123], hubs.Shanghai] },
  ];
  lanes.forEach((l) => L.polyline(l.p, { color: COMMODITIES[l.c].color, weight: l.w, opacity: 0.75, smoothFactor: 2 }).bindTooltip(l.n, { sticky: true }).addTo(sea));
  Object.entries(hubs).forEach(([n, ll]) => L.circleMarker(ll, { radius: 6, color: "#fff", weight: 2, fillColor: "#1b2a20", fillOpacity: 1 }).bindTooltip(n === "Shanghai" ? "Shanghai / Ningbo" : n, { permanent: true, direction: "right", className: "" }).addTo(sea));
  PORTS.filter((p) => ["Port Hedland", "Dampier", "Newcastle", "Hay Point & Dalrymple Bay", "Gladstone"].includes(p.name))
    .forEach((p) => L.circleMarker([p.lat, p.lng], { radius: 6, color: "#0ea5e9", weight: 2, fillColor: "#0ea5e9", fillOpacity: 0.6 }).bindTooltip(p.name).addTo(sea));
  sea.fitBounds([[-35, 80], [40, 150]]);

  // Destinations
  $("#dest").innerHTML = Object.entries(DESTINATIONS).map(([c, rows]) => `<div style="margin:10px 0"><div style="font-weight:600;margin-bottom:6px">${c}</div>
    <div class="stack">${rows.map(([n, p, col]) => `<div style="width:${p}%;background:${col};color:${["#be123c", "#ca8a04"].includes(col) ? "#1b2a20" : "#fff"}" title="${n} ${p}%">${p >= 6 ? `${n} ${p}%` : ""}</div>`).join("")}</div></div>`).join("");

  $("#suppliers").innerHTML = SUPPLIERS.map(([ic, t, d]) => `<div class="card"><div style="font-size:1.5rem">${ic}</div><h3>${t}</h3><p class="muted" style="margin:0;font-size:.88rem">${d}</p></div>`).join("");

  const sev = { High: "closed", Medium: "cm" };
  $("#risks").innerHTML = `<tr><th>Risk</th><th>What happens</th><th>Severity</th><th>Mitigations</th></tr>` + RISKS.map(([r, d, s, m]) => `<tr><td><b>${r}</b></td><td>${d}</td><td><span class="badge ${sev[s]}">${s}</span></td><td class="muted">${m}</td></tr>`).join("");
});
