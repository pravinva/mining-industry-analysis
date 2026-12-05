document.addEventListener("DOMContentLoaded", () => {
  let auMap = null, worldMap = null;

  $("#coGrid").innerHTML = COMPANIES.map((c) => {
    const n = MINES.filter((m) => m.company === c.id).length;
    return `<div class="co-card" data-id="${c.id}"><div class="bar" style="background:${c.color}"></div>
      <div class="nm">${c.name}</div>
      <div class="meta">${c.hq} · ${c.size}</div>
      <div class="chips">${c.commodities.slice(0, 4).map((k) => `<span class="chip" style="cursor:default">${commodityDot(k)}${COMMODITIES[k].label.split(" ")[0]}</span>`).join("")}</div>
      <div class="meta" style="margin-top:8px">${n} mapped AU sites · ${c.global.length} global locations</div></div>`;
  }).join("");
  $$("#coGrid .co-card").forEach((el) => el.addEventListener("click", () => { location.hash = el.dataset.id; }));

  function flow(steps) {
    return `<div class="flow">${steps.map(([ic, t, d], i) =>
      `${i ? '<div class="arrow"></div>' : ""}<div class="step"><div class="ic">${ic}</div><div class="t">${t}</div><div class="d">${d}</div></div>`).join("")}</div>`;
  }

  function show(id) {
    const c = companyById(id) || COMPANIES[0];
    $$("#coGrid .co-card").forEach((el) => el.classList.toggle("sel", el.dataset.id === c.id));
    const mines = MINES.filter((m) => m.company === c.id);
    $("#profile").innerHTML = `
      <div style="display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap">
        <div>
          <div class="eyebrow" style="color:${c.color}">${c.size} · ${c.listing}</div>
          <h2 style="font-size:1.9rem">${c.full}</h2>
          <div class="chips">${c.commodities.map(commodityChip).join("")}</div>
        </div>
        <div class="kpis" style="min-width:min(560px,100%)">
          <div class="kpi"><div class="v" style="font-size:1.1rem">${c.hq}</div><div class="l">Headquarters · est. ${c.founded}</div></div>
          <div class="kpi"><div class="v" style="font-size:1.1rem">${c.revenue}</div><div class="l">Revenue (approx.)</div></div>
          <div class="kpi"><div class="v" style="font-size:1.1rem">${c.workforce ? "~" + c.workforce.toLocaleString() : "n/a"}</div><div class="l">${c.workforceNote}</div></div>
        </div>
      </div>
      <p style="margin-top:14px;max-width:1000px">${c.summary}</p>
      <div class="tabs">
        <div class="tab active" data-t="assets">Australian assets</div>
        <div class="tab" data-t="tech">Technology &amp; equipment</div>
        <div class="tab" data-t="supply">Supply chain</div>
        <div class="tab" data-t="global">Global presence</div>
      </div>
      <div class="tab-panel active" data-p="assets">
        <div class="grid g2">
          <div class="map-box" id="auMap"></div>
          <div class="tbl-wrap" style="max-height:520px"><table class="tbl">
            <tr><th>Site</th><th>Commodity</th><th>Method</th><th>Status</th></tr>
            ${mines.length ? mines.map((m) => `<tr><td><b>${m.name}</b><br><small>${m.state} · ${m.owners}</small></td><td>${commodityDot(m.commodity)} ${COMMODITIES[m.commodity].label}</td><td>${m.type}</td><td>${statusBadge(m.status)}</td></tr>`).join("") : `<tr><td colspan="4" class="muted">No sites mapped yet for this operator.</td></tr>`}
          </table></div>
        </div>
      </div>
      <div class="tab-panel" data-p="tech">
        <div class="grid g2">
          <div class="card flat"><h3>Technology &amp; innovation</h3><ul class="ticks">${c.tech.map((t) => `<li>${t}</li>`).join("")}</ul></div>
          <div class="card flat"><h3>Key equipment</h3><ul class="ticks">${c.equipment.map((t) => `<li>${t}</li>`).join("")}</ul></div>
        </div>
      </div>
      <div class="tab-panel" data-p="supply">
        <h3>Pit-to-customer chain</h3>
        ${flow(c.supply)}
        <div class="card flat" style="margin-top:10px"><h3>Customers &amp; markets</h3><p>${c.customers}</p></div>
      </div>
      <div class="tab-panel" data-p="global">
        <div class="grid g2">
          <div class="map-box" id="worldMap"></div>
          <div class="tbl-wrap"><table class="tbl"><tr><th>Location</th><th>Country</th><th>Commodity</th></tr>
            <tr><td><b>Australian operations</b></td><td>Australia</td><td>${c.commodities.map((k) => commodityDot(k)).join(" ")}</td></tr>
            ${c.global.map((g) => `<tr><td>${g.site}</td><td>${g.country}</td><td>${commodityDot(g.c)} ${COMMODITIES[g.c]?.label || ""}</td></tr>`).join("")}
          </table></div>
        </div>
      </div>`;

    $$("#profile .tab").forEach((t) => t.addEventListener("click", () => {
      $$("#profile .tab").forEach((x) => x.classList.toggle("active", x === t));
      $$("#profile .tab-panel").forEach((p) => p.classList.toggle("active", p.dataset.p === t.dataset.t));
      if (t.dataset.t === "assets" && auMap) auMap.invalidateSize();
      if (t.dataset.t === "global") drawWorld(c);
    }));

    if (auMap) auMap.remove();
    if (worldMap) { worldMap.remove(); worldMap = null; }
    auMap = makeMap("auMap", { center: AU_CENTER, zoom: 4, minZoom: 3 });
    mines.forEach((m) => mineMarker(m, 8).bindPopup(minePopup(m)).addTo(auMap));
    RAIL.filter((r) => r.owner === c.id).forEach((r) => L.polyline(r.path, { color: r.color, weight: 3 }).bindTooltip(r.name).addTo(auMap));
    if (mines.length) auMap.fitBounds(L.latLngBounds(mines.map((m) => [m.lat, m.lng])).pad(0.3), { maxZoom: 7 });
  }

  function drawWorld(c) {
    if (worldMap) { worldMap.invalidateSize(); return; }
    worldMap = makeMap("worldMap", { center: [0, 60], zoom: 1, minZoom: 1 });
    const au = [-25.5, 134];
    const pts = [au];
    L.circleMarker(au, { radius: 12, color: "#fff", weight: 2, fillColor: c.color, fillOpacity: 0.9 }).bindPopup(`<b>${c.name} – Australia</b>`).addTo(worldMap);
    c.global.forEach((g) => {
      pts.push([g.lat, g.lng]);
      L.polyline([au, [g.lat, g.lng]], { color: c.color, weight: 1.2, opacity: 0.5, dashArray: "4 4" }).addTo(worldMap);
      L.circleMarker([g.lat, g.lng], { radius: 7, color: "#1b2a20", weight: 1.5, fillColor: COMMODITIES[g.c]?.color || "#fff", fillOpacity: 0.95 })
        .bindPopup(`<b>${g.site}</b><br>${g.country}<br>${COMMODITIES[g.c]?.label || ""}`).addTo(worldMap);
    });
    worldMap.fitBounds(L.latLngBounds(pts).pad(0.2));
  }

  window.addEventListener("hashchange", () => show(location.hash.slice(1)));
  show(location.hash.slice(1) || "bhp");

  // Matrix
  const keys = Object.keys(COMMODITIES).filter((k) => k !== "lng");
  $("#matrix").innerHTML = `<tr><th>Company</th>${keys.map((k) => `<th title="${COMMODITIES[k].label}">${commodityDot(k)}<br>${COMMODITIES[k].label.split(" ")[0]}</th>`).join("")}</tr>` +
    COMPANIES.map((c) => `<tr><td><a href="#${c.id}">${c.name}</a></td>${keys.map((k) => {
      const i = c.commodities.indexOf(k);
      return `<td style="text-align:center;color:${COMMODITIES[k].color}">${i === 0 ? "●" : i > 0 ? "○" : ""}</td>`;
    }).join("")}</tr>`).join("");

  // Workforce chart
  const w = COMPANIES.filter((c) => c.workforce).sort((a, b) => b.workforce - a.workforce);
  new Chart($("#cWork"), {
    type: "bar",
    data: { labels: w.map((c) => c.name), datasets: [{ data: w.map((c) => c.workforce), backgroundColor: w.map((c) => c.color), borderRadius: 6 }] },
    options: {
      indexAxis: "y", maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: (x) => `~${x.raw.toLocaleString()} · ${w[x.dataIndex].workforceNote}` } } },
      scales: { x: { type: "logarithmic", ticks: { callback: (v) => ([1000, 10000, 100000].includes(v) ? v.toLocaleString() : "") } } },
    },
  });

  const bands = [
    ["Majors (>10k workforce)", COMPANIES.filter((c) => c.workforce >= 10000)],
    ["Mid-tier (1k–10k)", COMPANIES.filter((c) => c.workforce && c.workforce < 10000)],
    ["Not disclosed / private", COMPANIES.filter((c) => !c.workforce)],
  ];
  $("#bands").innerHTML = bands.map(([t, list]) => `<div style="margin:10px 0"><div class="muted" style="font-size:.8rem;text-transform:uppercase;letter-spacing:.06em">${t}</div>
    <div class="chips" style="margin-top:6px">${list.map((c) => `<a class="chip" href="#${c.id}"><span class="dot" style="background:${c.color}"></span>${c.name}</a>`).join("")}</div></div>`).join("") +
    `<div style="margin:10px 0"><div class="muted" style="font-size:.8rem;text-transform:uppercase;letter-spacing:.06em">Juniors &amp; explorers (&lt;1k)</div><p style="margin-top:6px">Hundreds of ASX-listed explorers and developers (e.g. Arafura, Liontown, Greatland, Boss Energy, Northern Minerals) with small direct staff and heavy use of drilling contractors and consultants.</p></div>`;
});
