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

const VALUE_SHARE = {
  // [share of final-product value %, share of that stage's value captured in Australia %]. Indicative only.
  "Iron ore": [[10, 85], [4, 90], [8, 95], [25, 0], [35, 0], [18, 0]],
  "Met coal": [[12, 85], [4, 90], [10, 95], [15, 0], [40, 0], [19, 0]],
  Lithium: [[8, 85], [7, 85], [15, 20], [20, 0], [30, 0], [20, 0]],
  Copper: [[15, 85], [5, 90], [10, 50], [10, 50], [20, 0], [40, 0]],
  Gold: [[40, 95], [5, 95], [5, 95], [10, 40], [25, 20], [15, 0]],
  "Bauxite → Aluminium": [[5, 90], [15, 90], [20, 60], [25, 0], [35, 0]],
  "Rare earths": [[5, 90], [5, 90], [10, 90], [20, 10], [15, 0], [45, 0]],
  LNG: [[15, 90], [5, 90], [20, 90], [10, 10], [5, 5], [45, 0]],
};

const METS = [
  { ic: "🚜", t: "OEMs & dealers", share: [15, 25], foot: "Dealer and service networks in every major region, with large workshops in the Pilbara, Bowen Basin and Hunter Valley.", firms: [
    ["Caterpillar (WesTrac, Hastings Deering)", "US", "Haul trucks, excavators and dozers; WesTrac and Hastings Deering run the dealer and service network"],
    ["Komatsu", "Japan", "Haul trucks, excavators and drills, including autonomous haulage"],
    ["Liebherr", "Switzerland", "Large excavators, mining trucks and cranes"],
    ["Hitachi", "Japan", "Excavators and mining trucks"],
    ["Sandvik", "Sweden", "Drill rigs, rock tools and crushing equipment"],
    ["Epiroc", "Sweden", "Drill rigs, rock breakers and underground loaders"]] },
  { ic: "🏗️", t: "Mining contractors", share: [20, 35], foot: "Contract mining is common in iron ore and coal. Many large contractors are based in Perth and Brisbane.", firms: [
    ["Thiess", "Australia", "Contract load-and-haul, drill and blast, and overburden removal"],
    ["Macmahon", "Australia", "Contract mining and civil works across Australia"],
    ["Perenti (Barminco)", "Australia", "Contract mining; Barminco is the underground specialist"],
    ["NRW", "Australia", "Earthworks, civil and contract mining, mainly in WA"],
    ["MACA", "Australia", "Contract mining and earthmoving, mainly in WA"],
    ["Byrnecut", "Australia", "Open-cut and underground contract mining and civil works"],
    ["BGC Contracting", "Australia", "Civil, mining and earthworks contractor"]] },
  { ic: "💥", t: "Explosives", share: [5, 10], foot: "Bulk emulsion plants sit near most large open-cut mines, often on site under long-term supply contracts.", firms: [
    ["Orica", "Australia", "Bulk emulsion explosives, blast design and digital blasting"],
    ["Dyno Nobel", "Australia", "Bulk explosives and blasting services"],
    ["Enaex / Downer", "Chile / Australia", "Explosives (Enaex) and blasting services (Downer)"],
    ["AECI", "South Africa", "Explosives and blasting products"]] },
  { ic: "⛽", t: "Fuel & energy", share: [10, 20], foot: "Diesel is the largest energy cost for open-cut sites. Bulk fuel depots feed mines by road and rail, and renewable PPAs are growing.", firms: [
    ["Ampol", "Australia", "Bulk diesel supply to mine sites and ports"],
    ["BP", "UK", "Bulk fuel, lubricants and supply contracts"],
    ["Viva Energy", "Australia", "Fuel supply and distribution"],
    ["APA Group", "Australia", "Gas pipelines and gas supply for power and processing"],
    ["Woodside", "Australia", "Gas supply and LNG"],
    ["Renewables PPAs", "Various", "Solar, wind and batteries, usually with diesel or gas backup"]] },
  { ic: "🛞", t: "Tyres & consumables", share: [5, 10], foot: "Haul-truck tyres are a major cost. Grinding media and conveyor belting are supplied locally by Australian manufacturers.", firms: [
    ["Bridgestone", "Japan", "Haul-truck and loader tyres, with tyre management services"],
    ["Michelin", "France", "Off-the-road tyres for large haul trucks"],
    ["Moly-Cop", "Australia", "Grinding media and wear parts for mills"],
    ["Fenner (Fenner Dunlop)", "Australia", "Conveyor belting and idlers"]] },
  { ic: "🧪", t: "Reagents", share: [2, 5], foot: "Processing plants only, so this is nil for pure ore shipping. Cyanide, sulphuric acid and lime are bulk-supplied on contract.", firms: [
    ["Australian Gold Reagents", "Australia", "Cyanide for gold leaching"],
    ["Sulphuric acid suppliers", "Various", "Leaching and processing acid, supplied on contract"],
    ["Lime producers", "Various", "Neutralisation and pH control in processing"],
    ["Flotation reagent specialists", "Various", "Collectors, frothers and depressants for concentrators"]] },
  { ic: "🏕️", t: "Camps & FIFO", share: [5, 10], foot: "Accommodation villages, catering and charter flights for fly-in, fly-out crews between Perth, Brisbane and mine sites.", firms: [
    ["Civeo", "Canada", "Accommodation villages and catering"],
    ["Sodexo", "France", "Catering and facilities management at camps"],
    ["ESS (Compass Group)", "UK", "Camp operations, catering and facilities"],
    ["Qantas", "Australia", "Charter flights for FIFO crews"],
    ["Virgin Australia", "Australia", "Charter flights for FIFO crews"],
    ["Alliance Airlines", "Australia", "Regional charter flights to mine sites"],
    ["Nexus Airlines", "Australia", "Regional charter flights to remote sites"]] },
  { ic: "💻", t: "Technology & engineering", share: [3, 5], foot: "Automation, control systems and sensors on site. Engineering, procurement and construction (EPCM) firms run major projects.", firms: [
    ["Hexagon", "Sweden", "Mine planning, survey and digital mining software"],
    ["ABB", "Switzerland", "Electrification, drives and automation for mills and haulage"],
    ["Siemens", "Germany", "Automation, drives and electrification"],
    ["Emerson", "US", "Process control and automation"],
    ["Wabtec", "US", "Locomotives and rail equipment for heavy haul"],
    ["Worley", "Australia", "EPCM for mining and minerals projects"],
    ["Fluor", "US", "EPCM for large projects"],
    ["GHD", "Australia", "Engineering and consulting for mining and infrastructure"],
    ["Lycopodium", "Australia", "Process engineering for minerals processing"]] },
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
    const shares = VALUE_SHARE[n];
    const captured = steps.reduce((sum, _, i) => sum + (shares[i][0] * shares[i][1]) / 100, 0);
    const colourFor = (au) => (au >= 70 ? "#22c55e" : au > 0 ? "#f5b700" : "#64748b");
    const bars = steps.map(([t], i) => {
      const [v, au] = shares[i];
      const label = v >= 8 ? `${t.split(" (")[0]} ${v}%` : `${v}%`;
      return `<div title="${t}: ${v}% of final value, ${au}% captured in Australia" style="width:${v}%;background:${colourFor(au)};color:${au > 0 && au < 70 ? "#1b2a20" : "#fff"}">${label}</div>`;
    }).join("");
    $("#vcBody").innerHTML = `<div class="flow">${steps.map(([t, w, d], i) => `${i ? '<div class="arrow"></div>' : ""}<div class="step" style="border-color:${tag[w][0]}"><div class="badge" style="color:${tag[w][0]};border-color:${tag[w][0]}">${tag[w][1]}</div><div class="t" style="margin-top:8px">${t}</div><div class="d">${d || ""}</div></div>`).join("")}</div>
      <div class="pill-row" style="margin-top:6px">${Object.values(tag).map(([c, l]) => `<span class="chip" style="cursor:default"><span class="dot" style="background:${c}"></span>${l}</span>`).join("")}<span class="muted" style="margin-left:auto">${au} of ${steps.length} stages fully onshore</span></div>
      <div class="meter-label" style="margin-top:16px">Share of final-product value by stage (colour = share captured in Australia)</div>
      <div class="stack" style="height:40px;margin-top:6px">${bars}</div>
      <p style="margin:10px 0 0"><b>≈ ${captured.toFixed(0)}%</b> <span class="muted">of final-product value is captured in Australia (indicative)</span></p>
      <div class="note">Illustrative split, not a sourced dataset. Shares move with ore grade, price, currency and ownership. Verify with company reports or ABARES data before quoting.</div>`;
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

  const maxShare = 35;
  $("#suppliers").innerHTML = METS.map((m) => {
    const mid = (m.share[0] + m.share[1]) / 2;
    return `<div class="card pop mets-card">
      <div class="mets-head"><span class="mets-ic">${m.ic}</span><h3>${m.t}</h3></div>
      <div class="meter-label">Indicative share of site opex: ${m.share[0]}–${m.share[1]}%</div>
      <div class="meter"><div style="width:${((mid / maxShare) * 100).toFixed(1)}%"></div></div>
      <p class="muted mets-foot">${m.foot}</p>
      <ul class="mets-firms">${m.firms.map(([n, o, r]) => `<li><b>${n}</b> <span class="muted">· ${o}</span><div class="muted" style="font-size:.8rem">${r}</div></li>`).join("")}</ul>
    </div>`;
  }).join("");
  $("#metsNote").textContent = "Shares are indicative planning ranges, not a sourced dataset. They vary with commodity, mine type and contract model. Check company reports or ABS data before quoting.";

  const sev = { High: "closed", Medium: "cm" };
  $("#risks").innerHTML = `<tr><th>Risk</th><th>What happens</th><th>Severity</th><th>Mitigations</th></tr>` + RISKS.map(([r, d, s, m]) => `<tr><td><b>${r}</b></td><td>${d}</td><td><span class="badge ${sev[s]}">${s}</span></td><td class="muted">${m}</td></tr>`).join("");
});
