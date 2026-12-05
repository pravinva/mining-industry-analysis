function flowHtml(steps) {
  return steps.map(([ic, t, d], i) => `${i ? '<div class="arrow"></div>' : ""}<div class="step"><div class="ic">${ic}</div><div class="t">${t}</div><div class="d">${d}</div></div>`).join("");
}

function methodOf(m) {
  const s = m.type.toLowerCase();
  if (/in-situ/.test(s)) return "In-situ recovery";
  if (/dredge|dry mining/.test(s)) return "Dredge / dry mining";
  if (/longwall/.test(s)) return "Longwall";
  if (/cave/.test(s)) return "Caving";
  if (/strip/.test(s)) return "Strip mining";
  if (/open/.test(s) && /underground/.test(s)) return "Open pit + underground";
  if (/underground/.test(s)) return "Underground stoping";
  if (/refinery/.test(s) && !/open|strip/.test(s)) return "Processing only";
  return "Open pit / open cut";
}

document.addEventListener("DOMContentLoaded", () => {
  // Mine type tabs
  $("#typeTabs").innerHTML = MINE_TYPES.map((t, i) => `<div class="tab ${i ? "" : "active"}" data-k="${t.key}">${t.label}</div>`).join("");
  const showType = (k) => {
    const t = MINE_TYPES.find((x) => x.key === k);
    $$("#typeTabs .tab").forEach((x) => x.classList.toggle("active", x.dataset.k === k));
    $("#typeDiagram").innerHTML = DIAGRAMS[k];
    $("#typeText").innerHTML = `<h3>${t.label}</h3><p>${t.desc}</p><div class="muted" style="font-size:.8rem;text-transform:uppercase;letter-spacing:.06em">Australian examples</div><p>${t.examples}</p>`;
  };
  $$("#typeTabs .tab").forEach((x) => x.addEventListener("click", () => showType(x.dataset.k)));
  showType("open");

  // Method mix chart
  const mix = {};
  MINES.forEach((m) => (mix[methodOf(m)] = (mix[methodOf(m)] || 0) + 1));
  const mixE = Object.entries(mix).sort((a, b) => b[1] - a[1]);
  const pal = ["#f5b700", "#f97316", "#ef4444", "#a855f7", "#3b82f6", "#14b8a6", "#22c55e", "#94a3b8", "#a16207"];
  new Chart($("#cTypes"), {
    type: "doughnut",
    data: { labels: mixE.map(([k]) => k), datasets: [{ data: mixE.map(([, v]) => v), backgroundColor: pal, borderColor: "#ffffff" }] },
    options: { maintainAspectRatio: false, plugins: { legend: { position: "right" } } },
  });

  const keys = Object.keys(COMMODITIES).filter((k) => k !== "lng" && MINES.some((m) => m.commodity === k));
  const isUnder = (m) => /underground|cave|longwall/i.test(m.type) && !/open/i.test(m.type);
  const isBoth = (m) => /underground/i.test(m.type) && /open/i.test(m.type);
  new Chart($("#cSurfUnder"), {
    type: "bar",
    data: {
      labels: keys.map((k) => COMMODITIES[k].label.split(" ")[0]),
      datasets: [
        { label: "Surface", data: keys.map((k) => MINES.filter((m) => m.commodity === k && !isUnder(m) && !isBoth(m)).length), backgroundColor: "#f5b700" },
        { label: "Both", data: keys.map((k) => MINES.filter((m) => m.commodity === k && isBoth(m)).length), backgroundColor: "#a855f7" },
        { label: "Underground", data: keys.map((k) => MINES.filter((m) => m.commodity === k && isUnder(m)).length), backgroundColor: "#3b82f6" },
      ],
    },
    options: { maintainAspectRatio: false, scales: { x: { stacked: true }, y: { stacked: true } } },
  });

  // Remote ops map
  const map = makeMap("rocMap", { center: [-26, 118], zoom: 5, minZoom: 3 });
  ROCS.forEach((r) => {
    const co = companyById(r.company);
    r.targets.forEach((t) => {
      L.polyline([[r.lat, r.lng], t], { color: co.color, weight: 2, opacity: 0.75, dashArray: "6 6" }).addTo(map);
      L.circleMarker(t, { radius: 6, color: "#1b2a20", fillColor: co.color, fillOpacity: 0.95, weight: 1.5 }).addTo(map);
    });
    L.marker([r.lat, r.lng], { icon: L.divIcon({ className: "", html: '<div class="roc-icon"></div>', iconSize: [18, 18] }) }).bindPopup(`<b>${r.name}</b><br>${r.note}`).addTo(map);
  });
  MINES.filter((m) => m.commodity === "iron" && m.state === "WA").forEach((m) => mineMarker(m, 4).bindPopup(minePopup(m)).addTo(map));
  RAIL.filter((r) => ["bhp", "rio", "fmg", "hancock"].includes(r.owner)).forEach((r) => L.polyline(r.path, { color: r.color, weight: 2, opacity: 0.6 }).addTo(map));
  map.fitBounds([[-34, 113], [-19.5, 122]]);
  $("#rocList").innerHTML = `<h3>Operations centres</h3><ul class="clean">${ROCS.map((r) => {
    const co = companyById(r.company);
    const km = Math.round(map.distance([r.lat, r.lng], r.targets[0]) / 1000);
    return `<li><span class="dot" style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${co.color};margin-right:6px"></span><b>${r.name}</b><br><span class="muted">${r.note} About ${km.toLocaleString()} km to the first controlled site.</span></li>`;
  }).join("")}</ul>
  <div class="note">What's controlled remotely: autonomous haul fleets, autonomous drills, train scheduling and driverless trains (AutoHaul), car dumpers, stockyards, ship loaders and processing plants.</div>`;

  // Technology stack
  const stack = [
    ["Decisions", "Operations centre", [["🧭", "Integrated planning", "Mine-to-port scheduling"], ["📈", "Short-interval control", "Shift KPIs, dispatch"], ["🛡️", "Safety & cyber", "Collision avoidance, OT security"]]],
    ["Analytics & AI", "Optimisation", [["🔮", "Predictive maintenance", "Failure prediction for trucks, conveyors"], ["🧪", "Process control", "Mill & flotation set-points"], ["🪨", "Orebody knowledge", "Grade control, ore sorting"]]],
    ["Data platform", "IT/OT convergence", [["🗄️", "Historian & lakehouse", "Time-series + geospatial + ERP"], ["🧬", "Digital twin", "Plant & mine replicas"], ["🔗", "Integration", "Fleet, SCADA, SAP, geology"]]],
    ["Control systems", "OT", [["🚚", "Fleet management / AHS", "FrontRunner, MineStar Command"], ["🏭", "SCADA / DCS", "Processing plant control"], ["🚂", "Rail control", "AutoHaul, train management"]]],
    ["Connectivity", "Networks", [["📡", "Private LTE / 5G", "Low-latency autonomy"], ["🛰️", "Satellite & microwave", "Remote site backhaul"], ["📶", "Mesh / Wi-Fi", "Underground leaky feeder → LTE"]]],
    ["Edge", "Sensors & machines", [["🤖", "Autonomous machines", "Trucks, drills, dozers, loaders"], ["📍", "GNSS, LiDAR, radar", "Positioning & perception"], ["🌡️", "IoT sensors", "Vibration, payload, tyre, fatigue"]]],
  ];
  $("#stack").innerHTML = stack.map(([l, s, steps]) => `<div class="lane"><div class="lbl">${l}<small class="muted">${s}</small></div><div class="flow" style="padding:0">${steps.map(([ic, t, d], i) => `${i ? '<div style="width:10px"></div>' : ""}<div class="step"><div class="ic">${ic}</div><div class="t">${t}</div><div class="d">${d}</div></div>`).join("")}</div></div>`).join("");

  $("#timeline").innerHTML = AUTONOMY_TIMELINE.map((e) => `<div class="ev"><div class="yr">${e.yr}</div><div>${e.t}</div></div>`).join("");

  // Equipment
  const cats = [...new Set(EQUIPMENT.map((e) => e.cat))];
  let cat = "";
  $("#eqChips").innerHTML = `<span class="chip" data-c="">All</span>` + cats.map((c) => `<span class="chip" data-c="${c}">${c}</span>`).join("");
  const drawEq = () => {
    $$("#eqChips .chip").forEach((x) => x.classList.toggle("off", x.dataset.c !== cat));
    $("#eqTable").innerHTML = `<tr><th>Category</th><th>Equipment</th><th>Spec</th><th>Used by / at</th><th>OEM / support</th></tr>` +
      EQUIPMENT.filter((e) => !cat || e.cat === cat).map((e) => `<tr><td><span class="badge">${e.cat}</span></td><td><b>${e.item}</b></td><td>${e.spec}</td><td>${e.used}</td><td>${e.maker}</td></tr>`).join("");
  };
  $$("#eqChips .chip").forEach((x) => x.addEventListener("click", () => { cat = x.dataset.c; drawEq(); }));
  drawEq();

  $("#fIron").innerHTML = flowHtml([["💥", "Drill & blast", ""], ["🚚", "Load & haul", "AHS"], ["🪨", "Crush & screen", "Lump / fines"], ["🧱", "Blend & stockpile", "Pilbara Blend"], ["🚂", "Rail to port", ""]]);
  $("#fCopper").innerHTML = flowHtml([["⛏️", "Cave / stope", ""], ["⚙️", "SAG & ball mill", "+ HPGR"], ["🫧", "Flotation", "Cu-Au conc."], ["🔥", "Smelt & refine", "Olympic Dam / overseas"], ["🟧", "Cathode / doré", ""]]);
  $("#fLith").innerHTML = flowHtml([["⛏️", "Open pit", "Pegmatite"], ["🪨", "Crush", ""], ["🌊", "DMS + flotation", "SC6 conc."], ["🔥", "Calcine & leach", "Kwinana / China"], ["🔋", "Hydroxide", "Battery grade"]]);
  $("#fGold").innerHTML = flowHtml([["⛏️", "Mine", "Pit / UG"], ["⚙️", "Grind", "SAG/ball"], ["🧪", "Carbon-in-leach", "Cyanide"], ["⚡", "Elution & electrowin", ""], ["🥇", "Doré → Perth Mint", ""]]);
});
