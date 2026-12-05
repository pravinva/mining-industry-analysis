// Industry-level indicators. Approximate figures rounded for readability; see sources.html.

const STATE_WORKFORCE = [
  { state: "WA", name: "Western Australia", lat: -25.5, lng: 121.5, k: 140, focus: "Iron ore, gold, lithium, nickel, alumina, LNG" },
  { state: "QLD", name: "Queensland", lat: -22.0, lng: 145.5, k: 80, focus: "Met coal, copper, zinc, bauxite, LNG (CSG)" },
  { state: "NSW", name: "New South Wales", lat: -32.0, lng: 147.0, k: 45, focus: "Thermal coal, gold-copper, zinc" },
  { state: "SA", name: "South Australia", lat: -30.0, lng: 135.5, k: 12, focus: "Copper, uranium, iron ore, mineral sands" },
  { state: "VIC", name: "Victoria", lat: -37.0, lng: 144.5, k: 8, focus: "Gold, brown coal, aluminium" },
  { state: "NT", name: "Northern Territory", lat: -19.5, lng: 133.5, k: 6, focus: "Zinc, manganese, gold, LNG" },
  { state: "TAS", name: "Tasmania", lat: -42.0, lng: 146.5, k: 5, focus: "Zinc, tin, iron ore, copper" },
];

const ROLE_MIX = [
  { role: "Machinery operators & drivers", pct: 28, color: "#e8a23b" },
  { role: "Technicians & trades workers", pct: 26, color: "#f97316" },
  { role: "Professionals (engineers, geoscientists…)", pct: 15, color: "#3b82f6" },
  { role: "Managers", pct: 10, color: "#a855f7" },
  { role: "Labourers", pct: 9, color: "#94a3b8" },
  { role: "Clerical & administrative", pct: 8, color: "#14b8a6" },
  { role: "Other", pct: 4, color: "#475569" },
];

const ROLES = [
  { role: "Mining engineer", group: "Professional", demand: "Very high", trend: "↑↑", pay: "A$110k grad → A$250k+ senior", why: "Enrolments have collapsed since the 2014 peak while critical-minerals and underground (caving) projects need planners, geotech and ventilation engineers. Mining engineers sit on national shortage lists." },
  { role: "Geologist / resource geologist", group: "Professional", demand: "High", trend: "↑", pay: "A$110k → A$220k", why: "Exploration for copper, gold and critical minerals; grade control at expanding gold mines." },
  { role: "Metallurgist / process engineer", group: "Professional", demand: "High", trend: "↑↑", pay: "A$120k → A$230k", why: "Downstream processing (lithium hydroxide, rare-earth refining, green iron) and complex orebodies." },
  { role: "Geotechnical engineer", group: "Professional", demand: "Very high", trend: "↑↑", pay: "A$130k → A$250k", why: "Deeper pits, block/sublevel caving and post-Brumadinho tailings standards (GISTM)." },
  { role: "Heavy-duty diesel fitter", group: "Trades", demand: "Very high", trend: "↑", pay: "A$130k → A$190k (FIFO)", why: "Large mobile fleets; autonomy increases sensor/electrical content but does not remove maintenance." },
  { role: "Electrician / instrument technician", group: "Trades", demand: "Very high", trend: "↑↑", pay: "A$130k → A$200k (FIFO)", why: "Electrification of fleets, renewables microgrids, battery-electric trucks and automation hardware." },
  { role: "Autonomy & remote-ops controller", group: "Technology", demand: "High", trend: "↑↑↑", pay: "A$110k → A$170k", why: "Remote operations centres in Perth and Brisbane; AHS supervisors, rail controllers, pit controllers." },
  { role: "Data scientist / ML & OT engineer", group: "Technology", demand: "High", trend: "↑↑↑", pay: "A$140k → A$250k", why: "Digital twins, predictive maintenance, ore-body knowledge, IT/OT integration and cybersecurity." },
  { role: "Haul truck / plant operator", group: "Operator", demand: "Medium", trend: "↓", pay: "A$100k → A$150k (FIFO)", why: "Autonomous haulage is reducing driver roles in large open pits; demand persists in mid-tier gold and contractors." },
  { role: "Drill & blast engineer", group: "Professional", demand: "High", trend: "↑", pay: "A$120k → A$220k", why: "Fragmentation optimisation feeds mill throughput; autonomous drills shift work to design and analytics." },
  { role: "Environmental, closure & rehab specialist", group: "Professional", demand: "High", trend: "↑↑", pay: "A$100k → A$200k", why: "Mine closures (Argyle, Ranger, coal), tighter ESG reporting and heritage obligations." },
  { role: "Underground miner / jumbo operator", group: "Operator", demand: "High", trend: "↑", pay: "A$130k → A$180k (FIFO)", why: "Shift from open pit to underground at maturing gold and copper mines." },
];

const HIRING_FORECAST = {
  years: [2025, 2026, 2027, 2028, 2029, 2030],
  series: [
    { label: "Automation, remote ops & data roles", color: "#e8a23b", data: [100, 112, 126, 140, 155, 170] },
    { label: "Mining engineers", color: "#ef4444", data: [100, 106, 112, 118, 123, 128] },
    { label: "Metallurgists & process engineers", color: "#a855f7", data: [100, 105, 111, 117, 122, 126] },
    { label: "Geologists", color: "#3b82f6", data: [100, 104, 109, 113, 116, 119] },
    { label: "Electrical & mechanical trades", color: "#22c55e", data: [100, 104, 108, 112, 115, 118] },
    { label: "Haul truck operators", color: "#94a3b8", data: [100, 99, 97, 95, 92, 90] },
  ],
};

const HIRING_DRIVERS = [
  { t: "Critical minerals build-out", d: "Copper, rare earths, lithium refining and vanadium projects backed by the Critical Minerals Strategy, Production Tax Incentive and the US–Australia critical minerals framework (Oct 2025).", dir: "up" },
  { t: "Gold price boom", d: "Record A$ gold prices are extending mine lives, restarting mills and funding underground expansions across the WA Goldfields.", dir: "up" },
  { t: "Automation & remote operations", d: "Fewer in-pit operator roles, more technicians, controllers, data/OT engineers and cyber specialists, often Perth-based rather than FIFO.", dir: "mix" },
  { t: "Nickel & lithium downturn", d: "BHP Nickel West suspended (Oct 2024, ~3,000 jobs); lithium price slump in 2023–25 triggered care-and-maintenance and cuts, now stabilising.", dir: "down" },
  { t: "Ageing workforce & graduate gap", d: "Mining engineering enrolments fell by roughly 60%+ from the 2014 peak; many senior engineers are nearing retirement.", dir: "up" },
  { t: "Energy transition & closures", d: "Thermal coal mine closures toward 2030–35 create closure/rehab demand while shrinking operator roles in coal.", dir: "mix" },
];

const EXPORTS = [
  { c: "Iron ore", key: "iron", v: 116 },
  { c: "LNG", key: "lng", v: 63 },
  { c: "Gold", key: "gold", v: 47 },
  { c: "Metallurgical coal", key: "coal", v: 39 },
  { c: "Thermal coal", key: "coal", v: 29 },
  { c: "Aluminium & alumina", key: "bauxite", v: 17 },
  { c: "Copper", key: "copper", v: 14 },
  { c: "Lithium (spodumene)", key: "lithium", v: 5 },
  { c: "Zinc & lead", key: "zinc", v: 5 },
  { c: "Nickel", key: "nickel", v: 2 },
];

const DESTINATIONS = {
  "Iron ore": [["China", 84, "#ef4444"], ["Japan", 6, "#f8fafc"], ["South Korea", 6, "#3b82f6"], ["Taiwan", 2, "#22c55e"], ["Other", 2, "#64748b"]],
  "Metallurgical coal": [["India", 30, "#f97316"], ["Japan", 20, "#f8fafc"], ["South Korea", 13, "#3b82f6"], ["China", 12, "#ef4444"], ["Taiwan", 6, "#22c55e"], ["Europe", 8, "#a855f7"], ["Other", 11, "#64748b"]],
  "Thermal coal": [["Japan", 40, "#f8fafc"], ["China", 20, "#ef4444"], ["South Korea", 13, "#3b82f6"], ["Taiwan", 13, "#22c55e"], ["Other", 14, "#64748b"]],
  LNG: [["Japan", 37, "#f8fafc"], ["China", 28, "#ef4444"], ["South Korea", 15, "#3b82f6"], ["Taiwan", 11, "#22c55e"], ["Other", 9, "#64748b"]],
  "Lithium (spodumene)": [["China", 95, "#ef4444"], ["South Korea", 3, "#3b82f6"], ["Other", 2, "#64748b"]],
  "Copper concentrate": [["China", 35, "#ef4444"], ["Japan", 30, "#f8fafc"], ["South Korea", 15, "#3b82f6"], ["India", 8, "#f97316"], ["Other", 12, "#64748b"]],
};

const WORLD_SHARE = [
  { c: "Lithium", key: "lithium", share: 37, rank: "#1" },
  { c: "Iron ore", key: "iron", share: 37, rank: "#1" },
  { c: "Zircon", key: "sands", share: 30, rank: "#1–2" },
  { c: "Bauxite", key: "bauxite", share: 25, rank: "#2" },
  { c: "Manganese ore", key: "manganese", share: 14, rank: "#3" },
  { c: "Lead", key: "zinc", share: 10, rank: "#3" },
  { c: "Zinc", key: "zinc", share: 9, rank: "#3" },
  { c: "Uranium", key: "uranium", share: 8, rank: "#4" },
  { c: "Gold", key: "gold", share: 8, rank: "#3–4" },
  { c: "Copper", key: "copper", share: 4, rank: "#8–9" },
  { c: "Rare earths", key: "rare", share: 3, rank: "#4" },
  { c: "Nickel", key: "nickel", share: 2, rank: "Top 10" },
];

const EQUIPMENT = [
  { cat: "Haul trucks", item: "Caterpillar 797F", spec: "~363 t payload, mechanical drive", used: "BHP, Northern Star (793), Fortescue (793/789 autonomous)", maker: "Caterpillar (dealer: WesTrac / Hastings Deering)" },
  { cat: "Haul trucks", item: "Komatsu 930E / 980E", spec: "~290–363 t, electric drive", used: "Rio Tinto, Roy Hill, BMA (AHS FrontRunner)", maker: "Komatsu" },
  { cat: "Haul trucks", item: "Liebherr T 264 (battery-electric)", spec: "~240 t, zero-emission variant", used: "Fortescue", maker: "Liebherr" },
  { cat: "Haul trucks", item: "Hitachi EH5000AC-3", spec: "~296 t, trolley-ready", used: "Coal and gold operators", maker: "Hitachi Construction Machinery" },
  { cat: "Loading", item: "Liebherr R 9800 / R 9400 E", spec: "800 t / electric hydraulic excavator", used: "BHP, Fortescue, coal miners", maker: "Liebherr" },
  { cat: "Loading", item: "Komatsu PC8000 / P&H 4100 rope shovel", spec: "~40–100 t bucket loads", used: "Pilbara iron ore, Bowen coal", maker: "Komatsu Mining" },
  { cat: "Loading", item: "Draglines (Marion 8750, Bucyrus 8200)", spec: "~100 m boom, 100+ m³ buckets", used: "BMA, Whitehaven Blackwater, Anglo", maker: "Caterpillar (Bucyrus)" },
  { cat: "Drilling", item: "Epiroc Pit Viper 271/351", spec: "Autonomous rotary blasthole drill", used: "BHP, Rio Tinto, Fortescue", maker: "Epiroc" },
  { cat: "Drilling", item: "Caterpillar MD6250 / Sandvik DR412i", spec: "Autonomy-ready blasthole drills", used: "Open-pit gold & iron ore", maker: "Caterpillar / Sandvik" },
  { cat: "Underground", item: "Sandvik LH621i / Epiroc ST18", spec: "18–21 t loaders, AutoMine / 6th Sense", used: "Cadia, Northparkes, Ernest Henry, gold mines", maker: "Sandvik / Epiroc" },
  { cat: "Underground", item: "Sandvik TH663i / Epiroc MT65 trucks", spec: "63–65 t underground trucks; BEV variants", used: "Gold & base-metal mines", maker: "Sandvik / Epiroc" },
  { cat: "Underground", item: "Longwall systems", spec: "Shearer + hydraulic shields + AFC", used: "Narrabri, Moranbah North, Ulan, Moolarben", maker: "Komatsu (Joy), Caterpillar" },
  { cat: "Processing", item: "SAG & ball mills, HPGR", spec: "Up to 40 ft SAG mills", used: "Cadia, Boddington, KCGM, Olympic Dam", maker: "FLSmidth, Metso, CITIC HIC" },
  { cat: "Processing", item: "IsaMill™ & ISASMELT™", spec: "Fine grinding / bath smelting", used: "Mount Isa (invented), licensed globally", maker: "Glencore Technology" },
  { cat: "Processing", item: "Dense media separation & flotation", spec: "Spodumene concentrate (SC6)", used: "Greenbushes, Pilgangoora, Mt Holland", maker: "Various EPCM" },
  { cat: "Processing", item: "HPAL autoclaves", spec: "High-pressure acid leach of laterite", used: "Murrin Murrin", maker: "Glencore (Minara)" },
  { cat: "Rail", item: "Wabtec ES44ACi / Progress Rail SD70ACe", spec: "4,400 hp heavy-haul locomotives", used: "BHP, Rio (AutoHaul), Fortescue, Roy Hill", maker: "Wabtec / Progress Rail" },
  { cat: "Rail", item: "Ore cars", spec: "~240–270 cars, ~2.4–2.8 km, ~28–35 kt per train", used: "Pilbara heavy-haul lines", maker: "CRRC, Gemco Rail, others" },
  { cat: "Digital", item: "Fleet management (Cat MineStar, Komatsu FrontRunner, Modular DISPATCH, Wenco)", spec: "Dispatch, AHS, payload, health monitoring", used: "Most large mines", maker: "Caterpillar, Komatsu, Hexagon, Wenco" },
  { cat: "Digital", item: "Private LTE / 5G networks", spec: "Low-latency comms for autonomy", used: "Pilbara, Bowen Basin, underground mines", maker: "Nokia, Ericsson, Telstra" },
];

const AUTONOMY_TIMELINE = [
  { yr: "2008", t: "Rio Tinto trials Komatsu autonomous trucks at West Angelas — the start of large-scale autonomous haulage." },
  { yr: "2012", t: "Fortescue and Caterpillar begin autonomous haulage trials at Solomon." },
  { yr: "2013", t: "Rio Tinto opens its Perth Operations Centre to run Pilbara mines remotely." },
  { yr: "2017", t: "BHP converts Jimblebar to a fully autonomous haul fleet." },
  { yr: "2018", t: "Rio Tinto's AutoHaul runs the world's first fully autonomous heavy-haul train journey." },
  { yr: "2019", t: "BMA deploys autonomous trucks in coal at Goonyella Riverside." },
  { yr: "2021", t: "Newmont Boddington becomes the first open-pit gold mine in Australia with a fully autonomous fleet." },
  { yr: "2022", t: "Gudai-Darri opens as Rio's most automated mine; Fortescue signs a US$2.8B Liebherr deal for battery-electric trucks." },
  { yr: "2023", t: "Roy Hill completes its autonomous fleet conversion; Fortescue's Iron Bridge magnetite starts up." },
  { yr: "2025", t: "MinRes ramps Onslow Iron with autonomous road trains; battery-electric truck fleets move to field validation." },
];

const MINE_TYPES = [
  { key: "open", label: "Open pit (truck & shovel)", examples: "Mt Whaleback, KCGM Super Pit, Boddington, Greenbushes", desc: "Ore is drilled, blasted and loaded by shovels or excavators into haul trucks on a series of benches. Suits large, near-surface orebodies like Pilbara iron ore. Strip ratios rise as pits deepen, eventually favouring underground mining." },
  { key: "strip", label: "Strip mining (draglines)", examples: "Bowen Basin coal, Weipa & Huntly bauxite, Cloudbreak", desc: "Long strips of overburden are removed by draglines or truck-shovel fleets to expose flat-lying seams or near-surface deposits; spoil is cast into the previous strip and rehabilitated progressively." },
  { key: "cave", label: "Block & sublevel caving", examples: "Cadia, Northparkes, Carrapateena, Ernest Henry", desc: "An undercut is blasted beneath a large low-grade orebody; gravity causes the ore to cave and it is drawn from drawpoints by (increasingly autonomous) loaders. Lowest-cost underground method, but very capital-intensive." },
  { key: "stope", label: "Underground stoping", examples: "Olympic Dam, Jundee, Granny Smith, Cannington", desc: "Declines and levels are developed with jumbos; long-hole rigs blast stopes which are mucked by loaders and backfilled with paste. Typical for WA gold and base metals." },
  { key: "longwall", label: "Longwall (underground coal)", examples: "Narrabri, Moranbah North, Ulan, Moolarben", desc: "A shearer cuts coal across a 300 m+ face while hydraulic shields advance; the roof caves behind. Highly automated but gas and spontaneous combustion risks are significant." },
  { key: "isr", label: "In-situ recovery (ISR)", examples: "Four Mile / Beverley, Honeymoon (uranium)", desc: "Leach solution is pumped through permeable sandstone aquifers via wellfields to dissolve uranium, then recovered and processed at surface. Minimal surface disturbance." },
  { key: "dredge", label: "Dredge & dry mining (mineral sands)", examples: "Cooljarloo, Jacinth-Ambrosia, Cataby", desc: "Floating dredges or dry mining units excavate heavy mineral sands; wet concentrators separate ilmenite, rutile and zircon using gravity spirals." },
];
