const NAV = [
  ["index.html", "Map"],
  ["companies.html", "Companies"],
  ["operations.html", "Mines & Tech"],
  ["workforce.html", "Workforce & Hiring"],
  ["supply-chain.html", "Supply Chain"],
  ["global.html", "Global Presence"],
  ["graduates.html", "Careers & Twins"],
  ["sources.html", "Sources"],
];

function currentPage() {
  const p = location.pathname.split("/").pop() || "index.html";
  return p.endsWith(".html") ? p : (p === "" ? "index.html" : p + ".html");
}

function renderShell() {
  const page = currentPage();
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="inner">
      <a class="brand" href="index.html"><div class="logo">AU</div><div>Mining Industry Analysis <span class="sub">· Australia</span></div></a>
      <nav class="nav">${NAV.map(([href, label]) => `<a href="${href}" class="${href === page ? "active" : ""}">${label}</a>`).join("")}</nav>
    </div>`;
  document.body.prepend(header);

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="inner">
      <div>Compiled from public sources: company annual reports, Geoscience Australia, the Office of the Chief Economist, ABS, Jobs and Skills Australia and USGS. Figures are approximate. See <a href="sources.html">Sources</a>.</div>
      <div>Basemap © Esri · OpenStreetMap contributors</div>
    </div>`;
  document.body.append(footer);
}

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function commodityDot(key) {
  const c = COMMODITIES[key];
  return `<span class="dot" style="background:${c ? c.color : "#888"}"></span>`;
}

function commodityChip(key) {
  const c = COMMODITIES[key];
  if (!c) return "";
  return `<span class="chip" style="cursor:default">${commodityDot(key)}${c.label}</span>`;
}

function statusBadge(status) {
  const s = (status || "").toLowerCase();
  let cls = "op";
  if (s.startsWith("dev") || s.includes("ramp") || s.includes("construction")) cls = "dev";
  else if (s.includes("care") || s.includes("suspend") || s.includes("winding")) cls = "cm";
  else if (s.startsWith("closed") || s.includes("closing")) cls = "closed";
  return `<span class="badge ${cls}">${status}</span>`;
}

function companyById(id) {
  return COMPANIES.find((c) => c.id === id);
}

function makeMap(elId, opts = {}) {
  const map = L.map(elId, {
    zoomControl: true,
    worldCopyJump: true,
    scrollWheelZoom: opts.scrollWheelZoom ?? true,
    minZoom: opts.minZoom ?? 2,
  });
  const esri = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/";
  L.tileLayer(esri + "World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
    attribution: "Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors",
    maxZoom: 16,
  }).addTo(map);
  L.tileLayer(esri + "World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16, opacity: 0.8 }).addTo(map);
  if (opts.center) map.setView(opts.center, opts.zoom ?? 4);
  return map;
}

const AU_CENTER = [-26.5, 134.5];

function mineMarker(m, radius = 7) {
  const color = (COMMODITIES[m.commodity] || {}).color || "#999";
  const closed = /closed|suspend|care/i.test(m.status);
  return L.circleMarker([m.lat, m.lng], {
    radius,
    color: closed ? "#6b7280" : "#1b2a20",
    weight: closed ? 2 : 1.5,
    fillColor: color,
    fillOpacity: closed ? 0.35 : 0.92,
    dashArray: closed ? "2 2" : null,
  });
}

function minePopup(m) {
  const co = companyById(m.company);
  const also = (m.also || []).map((k) => COMMODITIES[k]?.label).filter(Boolean).join(", ");
  return `<b>${m.name}</b><br>
    <span style="color:${COMMODITIES[m.commodity].color}">●</span> ${COMMODITIES[m.commodity].label}${also ? ` <span class="muted">(+ ${also})</span>` : ""}<br>
    <span class="muted">Operator:</span> ${co ? co.name : m.owners}<br>
    <span class="muted">Type:</span> ${m.type} · ${m.state}<br>
    ${m.output ? `<span class="muted">Scale:</span> ${m.output}<br>` : ""}
    ${statusBadge(m.status)}`;
}

function chartDefaults() {
  if (!window.Chart) return;
  Chart.defaults.color = "#5b6b60";
  Chart.defaults.borderColor = "#dde6dc";
  Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
  Chart.defaults.plugins.legend.labels.boxWidth = 12;
}

document.addEventListener("DOMContentLoaded", () => {
  renderShell();
  chartDefaults();
});
