// Content and diagram generators for the Careers & Twins page.
// Edit the arrays below; every card, platform and diagram is rendered from them.

const C = { green: "#00843d", dkgreen: "#00602c", gold: "#f5b700", goldDk: "#8a6100", ink: "#1b2a20", muted: "#5b6b60", line: "#dde6dc", tint: "#e8f4ec", goldTint: "#fff6d6" };

const ROLES = [
  { i: "🛠️", t: "Mining data engineer", d: "Pipelines that bring haul, plant and maintenance data into one governed lakehouse.", pay: "A$110–140k", demand: 90, tools: ["Python", "SQL", "Spark", "Delta", "AVEVA PI"] },
  { i: "📈", t: "Mine data scientist", d: "Models ore grade, dispatch and energy use, then turns results into operating decisions.", pay: "A$115–145k", demand: 80, tools: ["scikit-learn", "XGBoost", "MLflow"] },
  { i: "🔧", t: "Predictive maintenance analyst", d: "Predicts failures on trucks, crushers and conveyors to cut unplanned downtime.", pay: "A$110–135k", demand: 85, tools: ["Time-series", "SAP PM", "Vibration"] },
  { i: "🧊", t: "Digital twin engineer", d: "Builds the virtual pit, plant or rail line and runs what-if scenarios on live data.", pay: "A$120–150k", demand: 75, tools: ["Unity", "Omniverse", "CesiumJS", "AnyLogic"] },
  { i: "🛰️", t: "Geospatial analyst", d: "Tracks pits, tailings, stockpiles and rehabilitation from satellites and drones.", pay: "A$100–130k", demand: 70, tools: ["QGIS", "Sentinel-2", "Earth Engine"] },
  { i: "🤖", t: "Autonomy data specialist", d: "Supports autonomous haulage and rail, dispatch and telemetry in remote ops centres.", pay: "A$115–140k", demand: 88, tools: ["Fleet systems", "OPC UA", "Python"] },
  { i: "🗓️", t: "Mine planning analyst", d: "Runs short-term schedules, sequencing optimisation and schedule-risk models.", pay: "A$105–130k", demand: 72, tools: ["Deswik", "Maptek", "OR-Tools"] },
];

const TRACKS = [
  { c: C.green, badge: "Track A", name: "Mining data engineering", ladder: ["Python and SQL", "Spark and Delta", "Pipelines and quality", "Governed lakehouse"], proof: "A public pipeline that publishes a clean, documented gold table.", roles: "Data engineer · OT data · analytics engineer" },
  { c: "#b45309", badge: "Track B", name: "Predictive and operations analytics", ladder: ["Statistics", "Time-series ML", "Simulation", "Optimisation"], proof: "A model that cuts a cost on a public or simulated dataset, stated in dollars or tonnes.", roles: "Data scientist · reliability · process analytics" },
  { c: C.dkgreen, badge: "Track C", name: "Digital twins and geospatial", ladder: ["QGIS and coordinates", "Satellite analysis", "3D and simulation", "Live twin with a loop"], proof: "A 3D or map view that updates from a feed and supports a what-if.", roles: "Twin engineer · simulation · geospatial" },
];

// k: free | student | trial | lic
const PLATFORMS = [
  { n: "Databricks Free Edition", s: "Databricks", k: "free", use: "Lakehouse, Spark, Delta tables, SQL, dashboards, MLflow", mine: "Used by many resources and energy data teams", url: "https://www.databricks.com/learn/free-edition" },
  { n: "Azure for Students", s: "Azure", k: "student", use: "Data services, IoT Hub, Digital Twins, Fabric", mine: "Microsoft stack is common in mining corporate IT", url: "https://azure.microsoft.com/en-us/free/students/" },
  { n: "Power BI Desktop", s: "Power BI", k: "free", use: "Dashboards and reports from almost any data source", mine: "Standard reporting tool at many operators", url: "https://www.microsoft.com/en-us/power-platform/products/power-bi/desktop" },
  { n: "AWS Educate", s: "AWS", k: "student", use: "Data lakes, IoT and ML services with student credits", mine: "AWS is widely used for mine data platforms", url: "https://aws.amazon.com/education/awseducate/" },
  { n: "Google Earth Engine", s: "Earth Engine", k: "free", use: "Petabyte-scale satellite analysis, free for learning and research", mine: "Standard for remote sensing in environment and closure work", url: "https://earthengine.google.com/" },
  { n: "Google Colab", s: "Colab", k: "free", use: "Free Python notebooks with CPU and limited GPU", mine: "Fast prototyping for analytics teams", url: "https://colab.research.google.com/" },
  { n: "QGIS", s: "QGIS", k: "free", use: "Open-source GIS: maps, layers, georeferencing", mine: "Used in geology and environment teams", url: "https://qgis.org/" },
  { n: "ArcGIS Pro", s: "ArcGIS Pro", k: "lic", use: "Esri GIS for mapping, spatial analysis and 3D", mine: "Very common in mine GIS, closure and approvals", url: "https://www.esri.com/" },
  { n: "Seeq", s: "Seeq", k: "trial", use: "Process time-series analytics for plants", mine: "Used in process industries, including minerals processing", url: "https://www.seeq.com/" },
  { n: "Ignition", s: "Ignition", k: "trial", use: "SCADA and HMI for plant control and dashboards", mine: "Common SCADA platform in mineral processing", url: "https://inductiveautomation.com/" },
];
const PILL = { free: ["free", "Free"], student: ["student", "Student offer"], trial: ["trial", "Free trial"], lic: ["lic", "Via UOW licence"] };

const PROJECTS = [
  { n: 1, t: "Mining production lakehouse", d: "Bronze, silver and gold tables of production and emissions, then a dashboard.", data: "NGER facility data, Geoscience Australia", track: "A", effort: "1–2 weekends", alt: "Microsoft Fabric or Power BI Desktop" },
  { n: 2, t: "Haul fleet simulation", d: "Find the truck-to-shovel ratio that maximises tonnes per hour.", data: "Synthetic, with stated cycle times", track: "B / C", effort: "1 weekend", alt: "Google Colab" },
  { n: 3, t: "Predictive maintenance", d: "Failure prediction with an alert threshold, tracked in MLflow.", data: "UCI AI4I 2020 (say it is a stand-in)", track: "B", effort: "1–2 weekends", alt: "Azure ML or Colab" },
  { n: 4, t: "Pit and tailings change", d: "Sentinel-2 time series flags water and vegetation change over a pit or dam.", data: "Copernicus Sentinel-2, OpenStreetMap", track: "C", effort: "2 weekends", alt: "Earth Engine alone" },
  { n: 5, t: "Iron ore price and AUD", d: "Iron ore against AUD/USD, and what a currency move does to A$ revenue.", data: "FRED PIORECRUSDM and DEXUSAL", track: "A / B", effort: "half a weekend", alt: "Power BI Desktop" },
  { n: 6, t: "Block model and kriging", d: "Interpolate grade from drill holes into a 3D block model with uncertainty.", data: "State drill-hole data or a synthetic deposit", track: "B / C", effort: "2 weekends", alt: "Colab with PyVista" },
  { n: 7, t: "Mini twin of a conveyor", d: "Simulated sensors stream over MQTT and drive a live 3D view with alerts.", data: "Synthetic sensor stream", track: "C", effort: "2–3 weekends", alt: "Azure IoT Hub or AWS IoT" },
  { n: 8, t: "Incident narratives", d: "Classify MSHA incident narratives, then rank causes with a Pareto chart.", data: "US MSHA mine accident data", track: "A / B", effort: "2 weekends", alt: "Colab with a small NLP model" },
];

const SOURCES = [
  { c: "Geology", n: "Geoscience Australia", d: "Operating mines, resources and geology layers", url: "https://www.ga.gov.au/" },
  { c: "Open data", n: "data.gov.au", d: "Federal catalogue of energy and resources datasets", url: "https://www.data.gov.au/" },
  { c: "Geology", n: "WA DMIRS (GSWA, MINEDEX)", d: "WA mines, tenements and drill holes", url: "https://www.dmp.wa.gov.au/" },
  { c: "Open data", n: "Queensland and NSW open data", d: "State mine and resource datasets", url: "https://www.data.qld.gov.au/" },
  { c: "Emissions", n: "Clean Energy Regulator (NGER)", d: "Facility-level emissions and energy", url: "https://cer.gov.au/" },
  { c: "Energy", n: "AEMO data", d: "NEM dispatch, prices and generation", url: "https://aemo.com.au/energy-systems/data-nem" },
  { c: "Prices", n: "FRED (St Louis Fed)", d: "Iron ore and AUD/USD price series", url: "https://fred.stlouisfed.org/" },
  { c: "Workforce", n: "ABS", d: "Labour force by industry and state", url: "https://www.abs.gov.au/" },
  { c: "Workforce", n: "Jobs and Skills Australia", d: "Occupation projections and shortage list", url: "https://www.jobsandskills.gov.au/" },
  { c: "Imagery", n: "Copernicus Data Space", d: "Sentinel-1 and Sentinel-2 satellite imagery", url: "https://dataspace.copernicus.eu/" },
  { c: "Safety", n: "US MSHA data", d: "Mine accident and injury records", url: "https://www.msha.gov/data-and-reports" },
  { c: "Datasets", n: "UCI AI4I 2020", d: "Synthetic predictive-maintenance data", url: "https://archive.ics.uci.edu/dataset/601" },
];

const USES = [
  { i: "🗺️", t: "Mine planning", d: "Test pit designs and schedules on NPV and risk before mining." },
  { i: "🚚", t: "Fleet dispatch", d: "Re-plan truck and shovel allocation from live queue data." },
  { i: "🛤️", t: "Rail and port", d: "Find the constraint in train, stockyard and ship-loading chains." },
  { i: "⚗️", t: "Process plant", d: "Tune grinding and flotation set-points to lift recovery." },
  { i: "🏔️", t: "Geotech monitoring", d: "Link radar and prism data to a 3D pit to warn of wall movement." },
  { i: "🌬️", t: "Ventilation", d: "Model airflow, heat and gas, and test emergency scenarios." },
  { i: "🔋", t: "Decarbonisation", d: "Test battery-electric charging and microgrids on cost and emissions." },
  { i: "🎓", t: "Training and safety", d: "Practise isolations and autonomous handover in 3D before site." },
];

const LEVELS = [
  { n: "Digital model", f: "No live data link", e: "A pit design used for planning and updated by hand.", c: "#64748b" },
  { n: "Digital shadow", f: "One-way: site to model", e: "Live truck positions shown over a 3D pit.", c: "#0369a1" },
  { n: "Digital twin", f: "Two-way: model changes the asset", e: "Dispatch re-planned from queue data and sent back to the fleet.", c: C.green, hi: true },
];

const LANES = [
  { c: C.green, tag: "Lane A", h: "Mining data engineer", q: "Mining engineering graduate (UOW) building governed lakehouse pipelines for mine data.", lead: "Lead with Project 1 and your certification." },
  { c: "#b45309", tag: "Lane B", h: "Operations analytics", q: "Predictive maintenance and fleet simulation experience that turns sensor data into tonnes and dollars.", lead: "Lead with Projects 2 or 3, result in the first line." },
  { c: C.dkgreen, tag: "Lane C", h: "Digital twin and geospatial", q: "QGIS, Sentinel-2 and 3D simulation for mine planning and monitoring.", lead: "Lead with the Project 7 live demo, and show the loop." },
];

const SPRINT = [
  ["Day 1", "Sign up for one free platform and load a CSV"],
  ["Day 2", "Bronze load and a README on GitHub"],
  ["Day 3", "Silver table with quality checks"],
  ["Day 4", "Gold metric and first chart"],
  ["Day 5", "One-page dashboard"],
  ["Day 6", "Write-up: question, method, result"],
  ["Day 7", "Post on LinkedIn, ask one industry person for feedback"],
];

const LAKEHOUSE = [
  { n: "Sources", d: "CSV from NGER, Geoscience Australia, state data", c: "#64748b", i: "📥" },
  { n: "Ingest", d: "Upload to a Volume or lakehouse", c: "#0369a1", i: "⬆️" },
  { n: "Bronze", d: "Raw as loaded, with source and load time", c: "#b45309", i: "🥉" },
  { n: "Silver", d: "Typed, cleaned, de-duplicated, tested", c: "#94a3b8", i: "🥈" },
  { n: "Gold", d: "Tonnes, emissions intensity, A$ per tonne", c: "#ca8a04", i: "🥇" },
  { n: "Serve", d: "Dashboard, notebook or Streamlit app", c: C.green, i: "📊" },
];

const TWIN_STACK = [
  { n: "Physical asset", d: "Trucks, conveyors, plant", c: "#475569", i: "⛏️" },
  { n: "Sensors and historian", d: "OPC UA, MQTT, PI tags", c: "#0369a1", i: "📡" },
  { n: "Data platform", d: "Lakehouse with governed tables", c: C.green, i: "🗄️" },
  { n: "Twin model", d: "Physics, simulation and ML", c: "#ca8a04", i: "🧮" },
  { n: "3D viewer", d: "Live status, alerts, what-ifs", c: "#7e22ce", i: "🖥️" },
  { n: "Actuation", d: "Dispatch, set-points, work orders", c: "#b91c1c", i: "🔁" },
];

// ---------- helpers ----------
const q = (s) => document.querySelector(s);
function shade(hex, pct) {
  const n = parseInt(hex.slice(1), 16);
  const f = pct / 100;
  const m = (c) => Math.max(0, Math.min(255, Math.round(f >= 0 ? c + (255 - c) * f : c * (1 + f))));
  return "#" + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => m(c).toString(16).padStart(2, "0")).join("");
}
function isLight(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 150;
}
function pillFor(k) { const [cls, txt] = PILL[k]; return `<span class="pill ${cls}">${txt}</span>`; }

// ---------- diagrams ----------

// Exploded stack: each layer is pulled apart vertically with guide lines between them.
function explodedStack(layers) {
  const W = 760, lh = 50, gap = 28, top = 22, dx = 44, dy = 16, x0 = 60, w = 360;
  const H = top + layers.length * lh + (layers.length - 1) * gap + 24;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Exploded layer diagram">`;
  layers.forEach((L, i) => {
    const y = top + i * (lh + gap);
    if (i > 0) {
      const yp = y - gap;
      s += `<line x1="${x0}" y1="${yp + lh - dy}" x2="${x0}" y2="${y}" stroke="#9bb5a3" stroke-width="1.5" stroke-dasharray="5 4"/>`;
      s += `<line x1="${x0 + w}" y1="${yp + lh}" x2="${x0 + w}" y2="${y}" stroke="#9bb5a3" stroke-width="1.5" stroke-dasharray="5 4"/>`;
    }
    const txt = isLight(L.c) ? C.ink : "#ffffff";
    s += `<polygon points="${x0 + w},${y} ${x0 + w + dx},${y - dy} ${x0 + w + dx},${y + lh - dy} ${x0 + w},${y + lh}" fill="${shade(L.c, -28)}"/>`;
    s += `<polygon points="${x0},${y} ${x0 + dx},${y - dy} ${x0 + w + dx},${y - dy} ${x0 + w},${y}" fill="${shade(L.c, 35)}"/>`;
    s += `<rect x="${x0}" y="${y}" width="${w}" height="${lh}" rx="10" fill="${L.c}"/>`;
    s += `<text x="${x0 + 18}" y="${y + lh / 2 + 6}" font-size="17" font-weight="700" fill="${txt}" font-family="Inter, sans-serif">${L.i}  ${L.n}</text>`;
    s += `<line x1="${x0 + w + dx + 8}" y1="${y + lh / 2 - dy / 2}" x2="${x0 + w + dx + 26}" y2="${y + lh / 2 - dy / 2}" stroke="${C.gold}" stroke-width="2"/>`;
    s += `<circle cx="${x0 + w + dx + 8}" cy="${y + lh / 2 - dy / 2}" r="4" fill="${C.gold}"/>`;
    s += `<text x="${x0 + w + dx + 32}" y="${y + lh / 2 + 5}" font-size="12.5" fill="${C.muted}" font-family="Inter, sans-serif">${L.d}</text>`;
  });
  return s + "</svg>";
}

// Exploded haul truck with numbered parts.
function truckExploded() {
  const badge = (x, y, n) => `<g><circle cx="${x}" cy="${y}" r="14" fill="${C.gold}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y + 5}" font-size="13" font-weight="800" text-anchor="middle" fill="${C.dkgreen}" font-family="Inter, sans-serif">${n}</text></g>`;
  return `<svg viewBox="0 0 640 370" role="img" aria-label="Exploded haul truck with numbered sensor locations">
    <defs>
      <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd44d"/><stop offset="1" stop-color="${C.gold}"/></linearGradient>
      <linearGradient id="grn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1aa055"/><stop offset="1" stop-color="${C.green}"/></linearGradient>
    </defs>
    <rect x="20" y="334" width="600" height="6" rx="3" fill="#c29a6e"/>
    <g stroke="#9bb5a3" stroke-width="1.5" stroke-dasharray="4 4">
      <line x1="150" y1="130" x2="150" y2="168"/><line x1="275" y1="130" x2="275" y2="190"/><line x1="275" y1="216" x2="275" y2="236"/><line x1="500" y1="130" x2="500" y2="236"/>
    </g>
    <rect x="70" y="40" width="130" height="90" rx="16" fill="url(#grn)"/>
    <rect x="84" y="56" width="70" height="34" rx="8" fill="#e3f1f7" opacity="0.9"/>
    <polygon points="200,40 200,90 232,90" fill="#0b6b33"/>
    ${badge(78, 44, 1)}
    <polygon points="220,40 586,40 558,132 220,132" fill="url(#gold)" stroke="#8a6100" stroke-width="2"/>
    <line x1="260" y1="60" x2="260" y2="112" stroke="#8a6100" stroke-width="1.5" opacity="0.5"/>
    <line x1="320" y1="60" x2="320" y2="112" stroke="#8a6100" stroke-width="1.5" opacity="0.5"/>
    <line x1="380" y1="60" x2="380" y2="112" stroke="#8a6100" stroke-width="1.5" opacity="0.5"/>
    <line x1="440" y1="60" x2="440" y2="112" stroke="#8a6100" stroke-width="1.5" opacity="0.5"/>
    <line x1="500" y1="60" x2="500" y2="112" stroke="#8a6100" stroke-width="1.5" opacity="0.5"/>
    ${badge(214, 48, 3)}
    <rect x="212" y="150" width="140" height="62" rx="10" fill="#475569"/>
    <rect x="226" y="164" width="30" height="14" rx="3" fill="#94a3b8"/>
    <rect x="262" y="164" width="30" height="14" rx="3" fill="#94a3b8"/>
    ${badge(206, 146, 2)}
    <rect x="80" y="244" width="500" height="24" rx="6" fill="#00602c"/>
    <rect x="80" y="258" width="500" height="10" rx="4" fill="#003d1c"/>
    ${badge(86, 240, 4)}
    <g>
      <circle cx="158" cy="302" r="40" fill="#1b2a20"/><circle cx="158" cy="302" r="18" fill="#9bb5a3"/><circle cx="158" cy="302" r="6" fill="#1b2a20"/>
      <circle cx="500" cy="302" r="40" fill="#1b2a20"/><circle cx="500" cy="302" r="18" fill="#9bb5a3"/><circle cx="500" cy="302" r="6" fill="#1b2a20"/>
    </g>
    ${badge(114, 262, 5)}
    ${badge(456, 262, 5)}
  </svg>`;
}

// Hub and spoke: data project in the centre, platforms around it.
function platformHub(list) {
  const W = 760, H = 500, cx = 380, cy = 250, rx = 300, ry = 185;
  const typeColor = { free: C.green, student: "#b45309", trial: "#2563eb", lic: "#475569" };
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Free platforms around a mine data project">`;
  list.forEach((p, i) => {
    const a = (-90 + (360 / list.length) * i) * Math.PI / 180;
    const x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    s += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${typeColor[p.k]}" stroke-width="2" stroke-dasharray="2 6" opacity="0.55"/>`;
  });
  s += `<circle cx="${cx}" cy="${cy}" r="78" fill="${C.gold}" opacity="0.18"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="62" fill="${C.green}"/>`;
  s += `<text x="${cx}" y="${cy - 6}" font-size="15" font-weight="800" fill="#fff" text-anchor="middle" font-family="Inter, sans-serif">Your mine</text>`;
  s += `<text x="${cx}" y="${cy + 12}" font-size="15" font-weight="800" fill="${C.gold}" text-anchor="middle" font-family="Inter, sans-serif">data project</text>`;
  list.forEach((p, i) => {
    const a = (-90 + (360 / list.length) * i) * Math.PI / 180;
    const x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    const w = 150, h = 46;
    s += `<g><rect x="${(x - w / 2).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${w}" height="${h}" rx="12" fill="#fff" stroke="${typeColor[p.k]}" stroke-width="2.5"/>`;
    s += `<text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" font-size="13" font-weight="700" fill="${C.ink}" text-anchor="middle" font-family="Inter, sans-serif">${p.s}</text></g>`;
  });
  return s + "</svg>";
}

// Digital twin feedback loop.
function twinLoop() {
  const box = (x, y, t, sub, gold) => `<rect x="${x}" y="${y}" width="200" height="70" rx="14" fill="${gold ? C.goldTint : "#fff"}" stroke="${gold ? C.gold : C.line}" stroke-width="2"/>
    <text x="${x + 100}" y="${y + 30}" font-size="14" font-weight="700" text-anchor="middle" fill="${gold ? C.goldDk : C.green}" font-family="Inter, sans-serif">${t}</text>
    <text x="${x + 100}" y="${y + 50}" font-size="11" text-anchor="middle" fill="${C.muted}" font-family="Inter, sans-serif">${sub}</text>`;
  const ar = (d) => `<path d="${d}" fill="none" stroke="${C.gold}" stroke-width="3" marker-end="url(#loopArrow)"/>`;
  const lbl = (x, y, t, a = "middle") => `<text x="${x}" y="${y}" font-size="11" font-weight="600" fill="${C.muted}" text-anchor="${a}" font-family="Inter, sans-serif">${t}</text>`;
  return `<svg viewBox="0 0 900 300" role="img" aria-label="Digital twin feedback loop">
    <defs><marker id="loopArrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="${C.gold}"/></marker></defs>
    <rect x="20" y="24" width="860" height="252" rx="22" fill="${C.tint}" opacity="0.5"/>
    ${box(40, 50, "Physical asset", "haul truck · conveyor · plant", false)}
    ${box(350, 50, "Sensors and historian", "OPC UA · MQTT · PI tags", false)}
    ${box(660, 50, "Data platform", "lakehouse · governed tables", false)}
    ${box(660, 200, "Twin model", "physics · simulation · ML", true)}
    ${box(350, 200, "Decisions", "what-if · optimise · alert", true)}
    ${box(40, 200, "Actuation", "dispatch · set-points · orders", true)}
    ${ar("M240 85 L346 85")}${ar("M550 85 L656 85")}${ar("M760 124 L760 196")}${ar("M656 235 L554 235")}${ar("M346 235 L244 235")}${ar("M140 196 L140 124")}
    ${lbl(293, 76, "telemetry")}${lbl(603, 76, "stream and store")}${lbl(774, 166, "model", "start")}${lbl(605, 256, "recommend")}${lbl(295, 256, "send plan")}${lbl(150, 166, "control", "start")}
    <text x="450" y="160" font-size="13" font-weight="700" fill="${C.dkgreen}" text-anchor="middle" font-family="Inter, sans-serif">Closed loop: the twin changes what the asset does</text>
  </svg>`;
}

// ---------- renderers ----------
function renderRoles() {
  q("#roleGrid").innerHTML = ROLES.map((r, i) => `
    <div class="icon-card pop" style="--card-accent:${[C.green, C.gold, "#00602c", "#0369a1", "#b45309", C.green, "#7e22ce"][i]}">
      <div class="big">${r.i}</div>
      <h3>${r.t}</h3>
      <p>${r.d}</p>
      <div class="meter-label">Demand outlook</div>
      <div class="meter"><div style="width:${r.demand}%"></div></div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
        <span class="pill free" style="background:${C.goldTint};color:${C.goldDk}">${r.pay}</span>
      </div>
      <div style="margin-top:8px">${r.tools.map((t) => `<span class="tagline">${t}</span>`).join("")}</div>
    </div>`).join("");
}

function renderTracks() {
  q("#trackGrid").innerHTML = TRACKS.map((t) => `
    <div class="track-card pop">
      <div class="track-head" style="--tc:${t.c}">
        <span class="badge-t">${t.badge}</span>
        <h3>${t.name}</h3>
      </div>
      <div class="track-body">
        <ul class="ladder" style="--tc:${t.c}">
          ${t.ladder.map((r, i) => `<li><span class="rung">${i + 1}</span>${r}</li>`).join("")}
        </ul>
        <div class="proof"><b>Proof project:</b> ${t.proof}</div>
        <p class="muted" style="font-size:.84rem;margin:12px 0 0"><b>Roles:</b> ${t.roles}</p>
      </div>
    </div>`).join("");
}

function renderPlatforms() {
  q("#platformGrid").innerHTML = PLATFORMS.map((p) => `
    <div class="platform-tile pop">
      <div>${pillFor(p.k)}</div>
      <h3>${p.n}</h3>
      <p>${p.use}</p>
      <div class="mine">⛏️ ${p.mine}</div>
      <a class="go" href="${p.url}" target="_blank" rel="noopener">Open platform →</a>
    </div>`).join("");
  q("#platformHub").innerHTML = platformHub(PLATFORMS);
}

function renderProjects() {
  q("#projectGrid").innerHTML = PROJECTS.map((p) => `
    <div class="project-card pop">
      <div class="pnum">${String(p.n).padStart(2, "0")}</div>
      <h3>${p.t}</h3>
      <p>${p.d}</p>
      <div><span class="tagline">Track ${p.track}</span><span class="tagline">⏱ ${p.effort}</span></div>
      <p style="margin-top:8px;font-size:.8rem"><b>Data:</b> ${p.data}</p>
      <div class="alt"><b>Free alternative:</b> ${p.alt}</div>
    </div>`).join("");
}

function renderSources() {
  q("#sourceGrid").innerHTML = SOURCES.map((s) => `
    <a class="src-tile pop" href="${s.url}" target="_blank" rel="noopener">
      <span class="tagline" style="margin:0">${s.c}</span>
      <b>${s.n}</b>
      <span>${s.d}</span>
    </a>`).join("");
}

function renderUses() {
  q("#useGrid").innerHTML = USES.map((u, i) => `
    <div class="use-card pop" style="border-top:4px solid ${[C.green, C.gold][i % 2]}">
      <div class="ico">${u.i}</div>
      <h3>${u.t}</h3>
      <p>${u.d}</p>
    </div>`).join("");
}

function renderLevels() {
  q("#levelRow").innerHTML = LEVELS.map((l, i) => `
    ${i ? '<div class="arrow-col">➜</div>' : ""}
    <div class="level-card ${l.hi ? "hi" : ""}" style="--lvc:${l.c}">
      <div class="flow-type">Level ${i + 1}</div>
      <h3>${l.n}</h3>
      <p><b>${l.f}</b></p>
      <p style="margin-top:6px">${l.e}</p>
    </div>`).join("");
}

function renderLanes() {
  q("#laneGrid").innerHTML = LANES.map((l) => `
    <div class="lane-card pop" style="--lc:${l.c}">
      <div class="hd">${l.tag}</div>
      <h3>${l.h}</h3>
      <blockquote>${l.q}</blockquote>
      <p class="muted" style="font-size:.86rem;margin:0">${l.lead}</p>
    </div>`).join("");
}

function renderSprint() {
  q("#sprint").innerHTML = SPRINT.map(([d, t]) => `<div class="day"><span class="d">${d}</span><p>${t}</p></div>`).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderRoles();
  renderTracks();
  renderPlatforms();
  renderProjects();
  renderSources();
  renderUses();
  renderLevels();
  renderLanes();
  renderSprint();
  q("#lakehouseStack").innerHTML = explodedStack(LAKEHOUSE);
  q("#twinStack").innerHTML = explodedStack(TWIN_STACK);
  q("#truck").innerHTML = truckExploded();
  q("#loop").innerHTML = twinLoop();
  q("#truckLegend").innerHTML = [
    ["Cab and operator", "Remote or autonomous mode, fuel, speed and operator alerts."],
    ["Engine and drivetrain", "Temperatures, oil pressure and fuel burn feed predictive maintenance (Project 3)."],
    ["Tray (dump body)", "Payload cell gives tonnes per load for fleet simulation (Project 2)."],
    ["Chassis and frame", "Structural loads and strain for safety and geotech monitoring."],
    ["Wheels and tyres", "Pressure and temperature set tyre life and cost per tonne."],
  ].map(([t, d], i) => `<div class="legend-item pop"><div class="num-badge">${i + 1}</div><div><b>${t}</b><span>${d}</span></div></div>`).join("");
});
