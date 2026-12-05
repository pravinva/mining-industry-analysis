document.addEventListener("DOMContentLoaded", () => {
  MINES.forEach((m, i) => (m.id = i));
  const mineCommodities = Object.keys(COMMODITIES).filter((k) => k !== "lng");
  const active = new Set(mineCommodities);
  let selectedId = null;

  // KPIs
  const operating = MINES.filter((m) => /operat|ramp/i.test(m.status)).length;
  $("#kpis").innerHTML = [
    ["~A$385B", "Resources & energy exports (FY25)", true],
    ["~290k", "Direct mining jobs (ABS)", false],
    [MINES.length, "Major sites mapped", false],
    [operating, "Operating / ramping", false],
    [new Set(MINES.map((m) => m.company).filter((c) => c !== "other")).size, "Operators profiled", false],
    [">550 Mt", "Port Hedland annual throughput", false],
  ].map(([v, l, a]) => `<div class="kpi"><div class="v ${a ? "accent" : ""}">${v}</div><div class="l">${l}</div></div>`).join("");

  // Map
  const map = makeMap("map", { center: AU_CENTER, zoom: 4, minZoom: 3 });
  const mineLayer = L.layerGroup().addTo(map);
  const portLayer = L.layerGroup();
  const railLayer = L.layerGroup();
  const lngLayer = L.layerGroup();

  PORTS.forEach((p) => {
    L.marker([p.lat, p.lng], { icon: L.divIcon({ className: "", html: '<div class="port-icon"></div>', iconSize: [14, 14] }) })
      .bindPopup(`<b>⚓ ${p.name}</b><br>${p.volume ? `<span class="muted">Throughput:</span> ${p.volume}<br>` : ""}${p.note}`)
      .addTo(portLayer);
  });
  RAIL.forEach((r) => {
    L.polyline(r.path, { color: r.color, weight: 3, opacity: 0.85, dashArray: r.dash || null }).bindTooltip(r.name, { sticky: true }).addTo(railLayer);
  });
  LNG.forEach((g) => {
    L.circleMarker([g.lat, g.lng], { radius: 8, color: "#1b2a20", weight: 1.5, fillColor: COMMODITIES.lng.color, fillOpacity: 0.9 })
      .bindPopup(`<b>🔥 ${g.name}</b><br><span class="muted">Owners:</span> ${g.owners}<br><span class="muted">Capacity:</span> ${g.capacity}<br>${g.note}`)
      .addTo(lngLayer);
  });

  L.control.layers(null, { "Mines": mineLayer, "Ports": portLayer, "Rail & haul corridors": railLayer, "LNG plants": lngLayer }, { collapsed: false, position: "topright" }).addTo(map);

  const legend = L.control({ position: "bottomleft" });
  legend.onAdd = () => {
    const d = L.DomUtil.create("div", "legend");
    d.innerHTML = Object.entries(COMMODITIES).map(([, c]) => `<div><span class="dot" style="background:${c.color}"></span>${c.label}</div>`).join("") +
      `<div style="margin-top:4px"><span class="dot" style="background:#fff;border-radius:2px;transform:rotate(45deg);border:2px solid #0ea5e9"></span>Port</div>`;
    return d;
  };
  legend.addTo(map);

  // Filters
  $("#commodityChips").innerHTML = mineCommodities.map((k) => `<span class="chip" data-k="${k}">${commodityDot(k)}${COMMODITIES[k].label}</span>`).join("");
  $$("#commodityChips .chip").forEach((ch) =>
    ch.addEventListener("click", () => {
      const k = ch.dataset.k;
      active.has(k) ? active.delete(k) : active.add(k);
      render();
    })
  );
  $("#allOn").onclick = () => { mineCommodities.forEach((k) => active.add(k)); render(); };
  $("#allOff").onclick = () => { active.clear(); render(); };

  const companyIds = [...new Set(MINES.map((m) => m.company))];
  $("#company").innerHTML += companyIds
    .map((id) => [id, id === "other" ? "Other operators" : companyById(id)?.name || id])
    .sort((a, b) => a[1].localeCompare(b[1]))
    .map(([id, n]) => `<option value="${id}">${n}</option>`).join("");
  $("#state").innerHTML += [...new Set(MINES.map((m) => m.state))].sort().map((s) => `<option>${s}</option>`).join("");
  ["#q", "#company", "#state", "#status", "#mtype"].forEach((s) => $(s).addEventListener("input", render));

  function statusClass(s) {
    s = s.toLowerCase();
    if (/dev|ramp|construction/.test(s)) return "dev";
    if (/care|suspend|winding/.test(s)) return "cm";
    if (/closed|closing/.test(s)) return "closed";
    return "op";
  }
  function typeMatch(m, t) {
    const s = m.type.toLowerCase();
    if (t === "open") return /open/.test(s);
    if (t === "under") return /underground|cave|longwall/.test(s);
    if (t === "strip") return /strip/.test(s);
    if (t === "isr") return /in-situ/.test(s);
    if (t === "dredge") return /dredge|dry/.test(s);
    return true;
  }

  function filtered() {
    const q = $("#q").value.trim().toLowerCase();
    const co = $("#company").value, st = $("#state").value, ss = $("#status").value, mt = $("#mtype").value;
    return MINES.filter((m) =>
      (active.has(m.commodity) || (m.also || []).some((a) => active.has(a))) &&
      (!co || m.company === co) && (!st || m.state === st) && (!ss || statusClass(m.status) === ss) && (!mt || typeMatch(m, mt)) &&
      (!q || [m.name, m.owners, companyById(m.company)?.name, m.note].join(" ").toLowerCase().includes(q))
    );
  }

  const markers = {};
  function render() {
    $$("#commodityChips .chip").forEach((ch) => ch.classList.toggle("off", !active.has(ch.dataset.k)));
    mineLayer.clearLayers();
    const rows = filtered();
    rows.forEach((m) => {
      const mk = mineMarker(m, m.id === selectedId ? 11 : 7).bindPopup(minePopup(m));
      mk.on("click", () => select(m.id, false));
      mk.addTo(mineLayer);
      markers[m.id] = mk;
    });
    $("#count").textContent = `${rows.length} of ${MINES.length} sites`;
    $("#list").innerHTML = rows
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((m) => `<div class="mine-item ${m.id === selectedId ? "sel" : ""}" data-id="${m.id}"><span class="dot" style="background:${COMMODITIES[m.commodity].color}"></span><div><div class="n">${m.name}</div><div class="s">${companyById(m.company)?.name || m.owners.split(" ")[0]} · ${m.state} · ${COMMODITIES[m.commodity].label}</div></div></div>`)
      .join("");
    $$("#list .mine-item").forEach((el) => el.addEventListener("click", () => select(+el.dataset.id, true)));
  }

  function select(id, fly) {
    selectedId = id;
    const m = MINES[id];
    const co = companyById(m.company);
    const also = (m.also || []).map(commodityChip).join(" ");
    $("#detail").classList.add("show");
    $("#detail").innerHTML = `
      <div class="eyebrow">${m.state} · ${m.type}</div>
      <h3>${m.name}</h3>
      <div class="pill-row" style="margin-bottom:10px">${commodityChip(m.commodity)} ${also} ${statusBadge(m.status)}</div>
      <div class="row"><div class="k">Operator</div><div>${co ? `<a href="companies.html#${co.id}">${co.name}</a>` : m.owners.split("·")[0]}</div></div>
      <div class="row"><div class="k">Ownership</div><div>${m.owners}</div></div>
      <div class="row"><div class="k">Method</div><div>${m.type}</div></div>
      ${m.output ? `<div class="row"><div class="k">Scale</div><div>${m.output}</div></div>` : ""}
      <div class="row"><div class="k">Location</div><div>${m.lat.toFixed(2)}, ${m.lng.toFixed(2)}</div></div>
      ${m.note ? `<p style="margin-top:12px">${m.note}</p>` : ""}
      ${co ? `<div class="card flat" style="margin-top:12px;padding:12px">
        <div class="muted" style="font-size:.78rem">About ${co.name}</div>
        <div style="font-size:.85rem">${co.summary.split(". ").slice(0, 2).join(". ")}.</div>
        <div style="margin-top:8px"><a href="companies.html#${co.id}">Open the ${co.name} deep dive →</a></div></div>` : ""}
      <button class="btn" style="margin-top:12px" id="closeDetail">Close</button>`;
    $("#closeDetail").onclick = () => $("#detail").classList.remove("show");
    render();
    if (fly) map.flyTo([m.lat, m.lng], 8, { duration: 0.8 });
    markers[id]?.openPopup();
  }

  render();
  map.fitBounds(L.latLngBounds(MINES.map((m) => [m.lat, m.lng])).pad(0.05));

  // Charts
  const byCount = (key) => MINES.reduce((acc, m) => ((acc[key(m)] = (acc[key(m)] || 0) + 1), acc), {});
  const cc = Object.entries(byCount((m) => m.commodity)).sort((a, b) => b[1] - a[1]);
  new Chart($("#cCommodity"), {
    type: "doughnut",
    data: { labels: cc.map(([k]) => COMMODITIES[k].label), datasets: [{ data: cc.map(([, v]) => v), backgroundColor: cc.map(([k]) => COMMODITIES[k].color), borderColor: "#ffffff" }] },
    options: { maintainAspectRatio: false, plugins: { legend: { position: "right", labels: { font: { size: 10 } } } } },
  });
  const sc = Object.entries(byCount((m) => m.state)).sort((a, b) => b[1] - a[1]);
  new Chart($("#cState"), {
    type: "bar",
    data: { labels: sc.map(([k]) => k), datasets: [{ data: sc.map(([, v]) => v), backgroundColor: "#f5b700", borderRadius: 6 }] },
    options: { maintainAspectRatio: false, plugins: { legend: { display: false } } },
  });
  const coc = Object.entries(byCount((m) => m.company)).filter(([k]) => k !== "other").sort((a, b) => b[1] - a[1]);
  new Chart($("#cCompany"), {
    type: "bar",
    data: { labels: coc.map(([k]) => companyById(k)?.name || k), datasets: [{ data: coc.map(([, v]) => v), backgroundColor: coc.map(([k]) => companyById(k)?.color || "#888"), borderRadius: 6 }] },
    options: { indexAxis: "y", maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { ticks: { font: { size: 10 } } } } },
  });
  new Chart($("#cExports"), {
    type: "bar",
    data: { labels: EXPORTS.map((e) => e.c), datasets: [{ label: "A$ billion", data: EXPORTS.map((e) => e.v), backgroundColor: EXPORTS.map((e) => COMMODITIES[e.key].color), borderRadius: 6 }] },
    options: { maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => `~A$${c.raw}B` } } } },
  });
});
