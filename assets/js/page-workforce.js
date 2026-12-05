document.addEventListener("DOMContentLoaded", () => {
  const total = STATE_WORKFORCE.reduce((s, x) => s + x.k, 0);
  const max = Math.max(...STATE_WORKFORCE.map((s) => s.k));

  const map = makeMap("stateMap", { center: AU_CENTER, zoom: 4, minZoom: 3, scrollWheelZoom: false });
  MINES.forEach((m) => L.circleMarker([m.lat, m.lng], { radius: 2.5, color: COMMODITIES[m.commodity].color, weight: 0, fillOpacity: 0.7 }).addTo(map));
  STATE_WORKFORCE.forEach((s) => {
    L.circleMarker([s.lat, s.lng], { radius: 8 + 42 * Math.sqrt(s.k / max), color: "#f5b700", weight: 2, fillColor: "#f5b700", fillOpacity: 0.25 })
      .bindTooltip(`<b>${s.name}</b><br>~${s.k}k jobs (${Math.round((s.k / total) * 100)}%)<br>${s.focus}`, { direction: "top" })
      .addTo(map);
    L.marker([s.lat, s.lng], { icon: L.divIcon({ className: "", html: `<div style="color:#1b2a20;font-weight:800;font-size:13px;text-align:center;transform:translate(-50%,-50%);white-space:nowrap">${s.state}<br><span style="font-weight:600;color:#a16207">${s.k}k</span></div>`, iconSize: [0, 0] }) }).addTo(map);
  });
  map.fitBounds([[-43, 113], [-11, 154]]);

  $("#stateBars").innerHTML = STATE_WORKFORCE.map((s) => `<div class="hbar"><div>${s.name}</div><div class="track"><div class="fill" style="width:${(s.k / max) * 100}%;background:linear-gradient(90deg,#f5b700,#00843d)"></div></div><div>~${s.k}k</div></div>
    <div class="muted" style="font-size:.75rem;margin:-4px 0 8px 150px">${s.focus}</div>`).join("");

  new Chart($("#cRoles"), {
    type: "doughnut",
    data: { labels: ROLE_MIX.map((r) => r.role), datasets: [{ data: ROLE_MIX.map((r) => r.pct), backgroundColor: ROLE_MIX.map((r) => r.color), borderColor: "#ffffff" }] },
    options: { maintainAspectRatio: false, plugins: { legend: { position: "right" }, tooltip: { callbacks: { label: (c) => `${c.label}: ~${c.raw}%` } } } },
  });

  const cos = COMPANIES.filter((c) => c.workforce).sort((a, b) => b.workforce - a.workforce);
  new Chart($("#cCos"), {
    type: "bar",
    data: { labels: cos.map((c) => c.name), datasets: [{ data: cos.map((c) => c.workforce), backgroundColor: cos.map((c) => c.color), borderRadius: 6 }] },
    options: {
      maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: (x) => `~${x.raw.toLocaleString()} (${cos[x.dataIndex].size})` } } },
      scales: { y: { type: "logarithmic", ticks: { callback: (v) => ([1000, 10000, 100000].includes(v) ? v.toLocaleString() : "") } }, x: { ticks: { font: { size: 10 } } } },
    },
  });

  new Chart($("#cForecast"), {
    type: "line",
    data: {
      labels: HIRING_FORECAST.years,
      datasets: HIRING_FORECAST.series.map((s) => ({ label: s.label, data: s.data, borderColor: s.color, backgroundColor: s.color, tension: 0.3, borderWidth: 2.5, pointRadius: 3 })),
    },
    options: { maintainAspectRatio: false, interaction: { mode: "index", intersect: false }, scales: { y: { title: { display: true, text: "Demand index (2025 = 100)" } } } },
  });

  const groups = [...new Set(ROLES.map((r) => r.group))];
  let g = "";
  $("#roleChips").innerHTML = `<span class="chip" data-g="">All roles</span>` + groups.map((x) => `<span class="chip" data-g="${x}">${x}</span>`).join("");
  const demandCls = { "Very high": "closed", High: "cm", Medium: "dev" };
  const draw = () => {
    $$("#roleChips .chip").forEach((x) => x.classList.toggle("off", x.dataset.g !== g));
    $("#roleTable").innerHTML = `<tr><th>Role</th><th>Group</th><th>Demand</th><th>Trend to 2030</th><th>Indicative pay</th><th>Why</th></tr>` +
      ROLES.filter((r) => !g || r.group === g).map((r) => `<tr><td><b>${r.role}</b></td><td>${r.group}</td><td><span class="badge ${demandCls[r.demand] || ""}">${r.demand}</span></td><td style="font-size:1.1rem;color:${r.trend.includes("↓") ? "#94a3b8" : "#22c55e"}">${r.trend}</td><td>${r.pay}</td><td class="muted">${r.why}</td></tr>`).join("");
  };
  $$("#roleChips .chip").forEach((x) => x.addEventListener("click", () => { g = x.dataset.g; draw(); }));
  draw();

  const ic = { up: "🟢 Upward pressure", down: "🔴 Downward pressure", mix: "🟡 Mix shift" };
  $("#drivers").innerHTML = HIRING_DRIVERS.map((d) => `<div class="card"><div class="muted" style="font-size:.78rem">${ic[d.dir]}</div><h3>${d.t}</h3><p class="muted" style="margin:0">${d.d}</p></div>`).join("");
});
