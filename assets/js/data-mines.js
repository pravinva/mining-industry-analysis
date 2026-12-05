// Approximate site coordinates and indicative scale. Verify against Geoscience Australia
// "Australian Operating Mines" and company reports before external use.

const COMMODITIES = {
  iron: { label: "Iron ore", color: "#ef4444" },
  coal: { label: "Coal", color: "#94a3b8" },
  gold: { label: "Gold", color: "#eab308" },
  copper: { label: "Copper", color: "#f97316" },
  lithium: { label: "Lithium", color: "#a855f7" },
  nickel: { label: "Nickel", color: "#22c55e" },
  bauxite: { label: "Bauxite / Alumina", color: "#ec4899" },
  zinc: { label: "Zinc · Lead · Silver", color: "#3b82f6" },
  uranium: { label: "Uranium", color: "#65a30d" },
  rare: { label: "Rare earths", color: "#14b8a6" },
  manganese: { label: "Manganese", color: "#d4a373" },
  sands: { label: "Mineral sands", color: "#c08457" },
  other: { label: "Other (tin, diamonds)", color: "#6b7280" },
  lng: { label: "LNG / Gas (energy)", color: "#0891b2" },
};

const MINES = [
  // ---------- Iron ore: Pilbara & beyond ----------
  { name: "Mt Whaleback (Newman)", lat: -23.36, lng: 119.67, state: "WA", commodity: "iron", company: "bhp", owners: "BHP 85% · Mitsui 7% · Itochu 8% (Mt Newman JV)", type: "Open pit", status: "Operating", output: "Part of BHP WAIO (~290 Mt/yr, 100% basis)", note: "One of the largest single open-pit iron ore mines in the world; anchors the Newman hub." },
  { name: "South Flank", lat: -22.98, lng: 118.9, state: "WA", commodity: "iron", company: "bhp", owners: "BHP 85% (Mining Area C JV)", type: "Open pit", status: "Operating", output: "~80 Mtpa capacity", note: "Replaced Yandi output; high-grade blend. Autonomous trucks and drills." },
  { name: "Mining Area C", lat: -22.92, lng: 118.98, state: "WA", commodity: "iron", company: "bhp", owners: "BHP 85% · Mitsui · Itochu", type: "Open pit", status: "Operating", output: "Combined with South Flank ~145 Mtpa hub", note: "Shares processing hub with South Flank." },
  { name: "Jimblebar", lat: -23.38, lng: 120.1, state: "WA", commodity: "iron", company: "bhp", owners: "BHP 85% · Mitsui · Itochu", type: "Open pit", status: "Operating", output: "~70 Mtpa capacity", note: "First BHP iron ore hub with a fully autonomous haul fleet." },
  { name: "Yandi", lat: -22.73, lng: 119.05, state: "WA", commodity: "iron", company: "bhp", owners: "BHP 85%", type: "Open pit", status: "Winding down", output: "End of life, replaced by South Flank", note: "Channel iron deposit (CID) operation." },
  { name: "Tom Price", lat: -22.71, lng: 117.79, state: "WA", commodity: "iron", company: "rio", owners: "Rio Tinto (Hamersley Iron) 100%", type: "Open pit", status: "Operating", output: "Part of Rio Pilbara (~330 Mt/yr shipments)", note: "Original Hamersley mine (1966)." },
  { name: "Paraburdoo", lat: -23.2, lng: 117.67, state: "WA", commodity: "iron", company: "rio", owners: "Rio Tinto 100%", type: "Open pit", status: "Operating", output: "", note: "Nearby Western Range JV with China Baowu." },
  { name: "Gudai-Darri", lat: -22.52, lng: 119.07, state: "WA", commodity: "iron", company: "rio", owners: "Rio Tinto 100%", type: "Open pit", status: "Operating", output: "~43 Mtpa capacity", note: "Rio's most technologically advanced mine: autonomous trucks, trains, drills, water carts and a digital replica." },
  { name: "Hope Downs 1", lat: -22.98, lng: 119.28, state: "WA", commodity: "iron", company: "rio", owners: "Rio Tinto 50% · Hancock 50%", type: "Open pit", status: "Operating", output: "", note: "Hope Downs 4 lies further south-west." },
  { name: "West Angelas", lat: -23.18, lng: 118.73, state: "WA", commodity: "iron", company: "rio", owners: "Robe River JV (Rio 53%, Mitsui, Nippon Steel)", type: "Open pit", status: "Operating", output: "", note: "" },
  { name: "Yandicoogina", lat: -22.8, lng: 119.23, state: "WA", commodity: "iron", company: "rio", owners: "Rio Tinto 100%", type: "Open pit", status: "Operating", output: "", note: "Channel iron deposit." },
  { name: "Brockman 4", lat: -22.47, lng: 117.32, state: "WA", commodity: "iron", company: "rio", owners: "Rio Tinto 100%", type: "Open pit", status: "Operating", output: "", note: "Early adopter of Komatsu FrontRunner autonomous haulage." },
  { name: "Cloudbreak", lat: -22.3, lng: 119.43, state: "WA", commodity: "iron", company: "fmg", owners: "Fortescue 100%", type: "Open pit (strip-style)", status: "Operating", output: "Chichester Hub (~90 Mtpa with Christmas Creek)", note: "Fortescue's first mine (2008)." },
  { name: "Christmas Creek", lat: -22.38, lng: 119.8, state: "WA", commodity: "iron", company: "fmg", owners: "Fortescue 100%", type: "Open pit (strip-style)", status: "Operating", output: "", note: "Testing ground for Fortescue battery-electric haul trucks." },
  { name: "Solomon Hub", lat: -22.17, lng: 117.9, state: "WA", commodity: "iron", company: "fmg", owners: "Fortescue 100%", type: "Open pit", status: "Operating", output: "~70 Mtpa", note: "Firetail, Kings Valley and Queens Valley pits." },
  { name: "Eliwana", lat: -22.42, lng: 116.9, state: "WA", commodity: "iron", company: "fmg", owners: "Fortescue 100%", type: "Open pit", status: "Operating", output: "~30 Mtpa", note: "Connected by a 143 km rail extension." },
  { name: "Iron Bridge (magnetite)", lat: -21.55, lng: 118.95, state: "WA", commodity: "iron", company: "fmg", owners: "Fortescue 69% · Formosa Plastics 31%", type: "Open pit + concentrator", status: "Ramping up", output: "22 Mtpa design (67% Fe concentrate)", note: "High-grade magnetite for lower-emission steelmaking; slurry pipeline to Port Hedland." },
  { name: "Roy Hill", lat: -22.62, lng: 119.96, state: "WA", commodity: "iron", company: "hancock", owners: "Hancock 70% · Marubeni · POSCO · China Steel", type: "Open pit", status: "Operating", output: "~60–64 Mtpa", note: "Single-mine operation with its own 344 km railway and port berths." },
  { name: "Onslow Iron (Ken's Bore)", lat: -22.1, lng: 116.1, state: "WA", commodity: "iron", company: "minres", owners: "Mineral Resources (majority) · Baowu · AMCI · POSCO", type: "Open pit", status: "Ramping up", output: "35 Mtpa design", note: "Private haul road with autonomous road trains to Port of Ashburton plus transhipping vessels." },
  { name: "Sino Iron (Cape Preston)", lat: -21.1, lng: 116.17, state: "WA", commodity: "iron", company: "other", owners: "CITIC Pacific Mining", type: "Open pit + concentrator", status: "Operating", output: "Magnetite concentrate", note: "Largest magnetite operation in Australia." },
  { name: "Karara", lat: -29.18, lng: 116.73, state: "WA", commodity: "iron", company: "other", owners: "Ansteel (Karara Mining)", type: "Open pit + concentrator", status: "Operating", output: "~8 Mtpa concentrate", note: "Mid West magnetite; exports via Geraldton." },
  { name: "Middleback Ranges (Iron Duke)", lat: -33.0, lng: 137.1, state: "SA", commodity: "iron", company: "other", owners: "GFG Alliance (SIMEC Mining)", type: "Open pit", status: "Operating", output: "", note: "Feeds Whyalla steelworks (placed into administration in 2025)." },
  { name: "Savage River", lat: -41.55, lng: 145.18, state: "TAS", commodity: "iron", company: "other", owners: "Grange Resources", type: "Open pit + concentrator", status: "Operating", output: "~2.5 Mtpa pellets", note: "Slurry pipeline to Port Latta pellet plant." },

  // ---------- Coal: Bowen, Galilee, Hunter, Gunnedah ----------
  { name: "Goonyella Riverside", lat: -21.75, lng: 147.97, state: "QLD", commodity: "coal", company: "bhp", owners: "BHP Mitsubishi Alliance (BMA) 50:50", type: "Open cut (dragline + truck/shovel)", status: "Operating", output: "Met coal", note: "BMA's first autonomous haulage deployment in coal." },
  { name: "Peak Downs", lat: -22.25, lng: 148.19, state: "QLD", commodity: "coal", company: "bhp", owners: "BMA", type: "Open cut (dragline)", status: "Operating", output: "Hard coking coal", note: "" },
  { name: "Saraji", lat: -22.42, lng: 148.28, state: "QLD", commodity: "coal", company: "bhp", owners: "BMA", type: "Open cut (dragline)", status: "Operating", output: "Hard coking coal", note: "" },
  { name: "Caval Ridge", lat: -22.12, lng: 148.05, state: "QLD", commodity: "coal", company: "bhp", owners: "BMA", type: "Open cut", status: "Operating", output: "Hard coking coal", note: "" },
  { name: "Daunia", lat: -22.07, lng: 148.27, state: "QLD", commodity: "coal", company: "whc", owners: "Whitehaven Coal (from BMA, 2024)", type: "Open cut", status: "Operating", output: "Met coal", note: "Acquired with Blackwater for US$3.2B." },
  { name: "Blackwater", lat: -23.6, lng: 148.88, state: "QLD", commodity: "coal", company: "whc", owners: "Whitehaven 70% (sell-down to Nippon Steel/JFE)", type: "Open cut (dragline)", status: "Operating", output: "Met coal", note: "One of Australia's largest coal mines by area." },
  { name: "Moranbah North", lat: -21.92, lng: 148.03, state: "QLD", commodity: "coal", company: "anglo", owners: "Anglo American (steelmaking coal under divestment)", type: "Underground longwall", status: "Suspended", output: "Met coal", note: "Underground longwall; operations interrupted after 2025 gas ignition event." },
  { name: "Hail Creek", lat: -21.48, lng: 148.38, state: "QLD", commodity: "coal", company: "glencore", owners: "Glencore", type: "Open cut", status: "Operating", output: "Met coal", note: "" },
  { name: "Carmichael", lat: -22.05, lng: 146.32, state: "QLD", commodity: "coal", company: "other", owners: "Bravus Mining (Adani Group)", type: "Open cut", status: "Operating", output: "~10 Mtpa thermal", note: "Galilee Basin; 200 km rail link to Abbot Point." },
  { name: "Hunter Valley Operations", lat: -32.45, lng: 151.03, state: "NSW", commodity: "coal", company: "yancoal", owners: "Yancoal · Glencore JV", type: "Open cut", status: "Operating", output: "Thermal & semi-soft", note: "" },
  { name: "Mount Thorley Warkworth", lat: -32.62, lng: 151.08, state: "NSW", commodity: "coal", company: "yancoal", owners: "Yancoal (managed)", type: "Open cut", status: "Operating", output: "Thermal & semi-soft", note: "" },
  { name: "Moolarben", lat: -32.32, lng: 149.8, state: "NSW", commodity: "coal", company: "yancoal", owners: "Yancoal 95%", type: "Open cut + underground", status: "Operating", output: "~20 Mtpa thermal", note: "" },
  { name: "Ulan", lat: -32.28, lng: 149.73, state: "NSW", commodity: "coal", company: "glencore", owners: "Glencore", type: "Underground longwall", status: "Operating", output: "Thermal", note: "" },
  { name: "Mangoola", lat: -32.33, lng: 150.63, state: "NSW", commodity: "coal", company: "glencore", owners: "Glencore", type: "Open cut", status: "Operating", output: "Thermal", note: "" },
  { name: "Mt Arthur", lat: -32.33, lng: 150.89, state: "NSW", commodity: "coal", company: "bhp", owners: "BHP 100%", type: "Open cut", status: "Closing 2030", output: "Thermal", note: "BHP plans to cease mining in 2030." },
  { name: "Bengalla", lat: -32.28, lng: 150.83, state: "NSW", commodity: "coal", company: "other", owners: "New Hope Group", type: "Open cut", status: "Operating", output: "Thermal", note: "" },
  { name: "Maules Creek", lat: -30.52, lng: 150.3, state: "NSW", commodity: "coal", company: "whc", owners: "Whitehaven 75% · Itochu · J-Power", type: "Open cut", status: "Operating", output: "High-CV thermal & semi-soft", note: "Gunnedah Basin flagship." },
  { name: "Narrabri", lat: -30.33, lng: 149.85, state: "NSW", commodity: "coal", company: "whc", owners: "Whitehaven 77.5%", type: "Underground longwall", status: "Operating", output: "Thermal", note: "" },
  { name: "Loy Yang (brown coal)", lat: -38.25, lng: 146.58, state: "VIC", commodity: "coal", company: "other", owners: "AGL Energy", type: "Open cut (brown coal)", status: "Closing 2035", output: "Feeds Loy Yang A power station", note: "Latrobe Valley lignite; domestic power only." },
  { name: "Collie Basin", lat: -33.36, lng: 116.15, state: "WA", commodity: "coal", company: "other", owners: "Premier Coal · Griffin Coal", type: "Open cut", status: "Operating", output: "Domestic power", note: "Phasing down with WA coal power exit by ~2030." },

  // ---------- Gold ----------
  { name: "KCGM Super Pit (Fimiston)", lat: -30.78, lng: 121.5, state: "WA", commodity: "gold", company: "nst", owners: "Northern Star 100%", type: "Open pit + underground", status: "Operating", output: "~0.5 Moz/yr, mill expansion to 27 Mtpa", note: "Iconic Kalgoorlie open pit, ~3.5 km long." },
  { name: "Jundee", lat: -26.37, lng: 120.62, state: "WA", commodity: "gold", company: "nst", owners: "Northern Star 100%", type: "Underground", status: "Operating", output: "~0.3 Moz/yr", note: "" },
  { name: "Thunderbox", lat: -27.98, lng: 121.05, state: "WA", commodity: "gold", company: "nst", owners: "Northern Star 100%", type: "Open pit + underground", status: "Operating", output: "", note: "" },
  { name: "Hemi (De Grey project)", lat: -20.85, lng: 118.8, state: "WA", commodity: "gold", company: "nst", owners: "Northern Star (acquired De Grey, 2025)", type: "Open pit", status: "Development", output: "Planned ~0.5 Moz/yr", note: "Large Pilbara gold discovery near Port Hedland." },
  { name: "Boddington", lat: -32.75, lng: 116.37, state: "WA", commodity: "gold", also: ["copper"], company: "newmont", owners: "Newmont 100%", type: "Open pit", status: "Operating", output: "~0.6–0.7 Moz Au + copper", note: "Australia's largest gold mine by output; autonomous haul fleet." },
  { name: "Cadia Valley", lat: -33.46, lng: 148.99, state: "NSW", commodity: "gold", also: ["copper"], company: "newmont", owners: "Newmont 100% (ex-Newcrest)", type: "Underground block cave", status: "Operating", output: "~0.5 Moz Au + ~90 kt Cu", note: "Panel caving at scale; one of the world's largest gold-copper deposits." },
  { name: "Tanami", lat: -19.98, lng: 129.72, state: "NT", commodity: "gold", company: "newmont", owners: "Newmont 100%", type: "Underground", status: "Operating", output: "~0.4 Moz/yr; Tanami Expansion 2", note: "Remote desert operation; FIFO from Alice Springs/Darwin/Perth." },
  { name: "Telfer", lat: -21.71, lng: 122.21, state: "WA", commodity: "gold", also: ["copper"], company: "other", owners: "Greatland Gold (from Newmont, 2024)", type: "Open pit + underground", status: "Operating", output: "", note: "Processes ore from nearby Havieron." },
  { name: "Cowal", lat: -33.64, lng: 147.42, state: "NSW", commodity: "gold", company: "evn", owners: "Evolution Mining 100%", type: "Open pit + underground", status: "Operating", output: "~0.3 Moz/yr", note: "" },
  { name: "Mungari", lat: -30.83, lng: 121.25, state: "WA", commodity: "gold", company: "evn", owners: "Evolution Mining 100%", type: "Open pit + underground", status: "Operating", output: "", note: "Mill expansion to 4.2 Mtpa." },
  { name: "St Ives", lat: -31.22, lng: 121.68, state: "WA", commodity: "gold", company: "goldfields", owners: "Gold Fields 100%", type: "Open pit + underground", status: "Operating", output: "~0.3+ Moz/yr", note: "Large hybrid renewable microgrid." },
  { name: "Granny Smith", lat: -28.8, lng: 122.36, state: "WA", commodity: "gold", company: "goldfields", owners: "Gold Fields 100%", type: "Underground", status: "Operating", output: "~0.3 Moz/yr", note: "" },
  { name: "Agnew", lat: -27.98, lng: 120.7, state: "WA", commodity: "gold", company: "goldfields", owners: "Gold Fields 100%", type: "Underground", status: "Operating", output: "", note: "Wind + solar + battery microgrid (one of the largest at an Australian mine)." },
  { name: "Gruyere", lat: -27.99, lng: 123.83, state: "WA", commodity: "gold", company: "goldfields", owners: "Gold Fields (acquired Gold Road, 2025)", type: "Open pit", status: "Operating", output: "~0.3 Moz/yr", note: "" },
  { name: "Tropicana", lat: -29.24, lng: 124.55, state: "WA", commodity: "gold", company: "other", owners: "AngloGold Ashanti 70% · Regis 30%", type: "Open pit + underground", status: "Operating", output: "~0.45 Moz/yr (100%)", note: "" },
  { name: "Duketon", lat: -27.95, lng: 122.35, state: "WA", commodity: "gold", company: "other", owners: "Regis Resources", type: "Open pit + underground", status: "Operating", output: "", note: "" },
  { name: "Fosterville", lat: -36.7, lng: 144.5, state: "VIC", commodity: "gold", company: "other", owners: "Agnico Eagle", type: "Underground", status: "Operating", output: "", note: "Famous for the ultra-high-grade Swan Zone." },
  { name: "Ravenswood", lat: -20.1, lng: 146.9, state: "QLD", commodity: "gold", company: "other", owners: "Ravenswood Gold", type: "Open pit", status: "Operating", output: "", note: "" },

  // ---------- Copper ----------
  { name: "Olympic Dam", lat: -30.44, lng: 136.88, state: "SA", commodity: "copper", also: ["uranium", "gold"], company: "bhp", owners: "BHP 100%", type: "Underground (sublevel open stoping) + smelter/refinery", status: "Operating", output: "Copper SA ~320 kt Cu/yr (incl. Prominent Hill & Carrapateena)", note: "One of the world's largest known uranium deposits; integrated smelter and refinery." },
  { name: "Prominent Hill", lat: -29.72, lng: 135.58, state: "SA", commodity: "copper", also: ["gold"], company: "bhp", owners: "BHP (ex-OZ Minerals, 2023)", type: "Underground", status: "Operating", output: "", note: "" },
  { name: "Carrapateena", lat: -31.27, lng: 137.47, state: "SA", commodity: "copper", also: ["gold"], company: "bhp", owners: "BHP (ex-OZ Minerals)", type: "Underground sublevel cave → block cave", status: "Operating", output: "", note: "" },
  { name: "Mount Isa Mines", lat: -20.73, lng: 139.49, state: "QLD", commodity: "copper", also: ["zinc"], company: "glencore", owners: "Glencore", type: "Underground + copper smelter", status: "Underground copper closed 2025", output: "Smelter continues on third-party feed", note: "Birthplace of ISASMELT and IsaMill technologies." },
  { name: "Ernest Henry", lat: -20.44, lng: 140.71, state: "QLD", commodity: "copper", also: ["gold"], company: "evn", owners: "Evolution Mining 100%", type: "Underground sublevel cave", status: "Operating", output: "", note: "" },
  { name: "Northparkes", lat: -32.93, lng: 148.0, state: "NSW", commodity: "copper", also: ["gold"], company: "evn", owners: "Evolution 80% · Sumitomo 20%", type: "Underground block cave", status: "Operating", output: "", note: "Pioneer of automated loaders in block caving." },
  { name: "CSA (Cobar)", lat: -31.45, lng: 145.8, state: "NSW", commodity: "copper", company: "other", owners: "Metals Acquisition Ltd", type: "Underground", status: "Operating", output: "~40 kt Cu/yr", note: "One of Australia's highest-grade copper mines." },
  { name: "Golden Grove", lat: -28.76, lng: 116.96, state: "WA", commodity: "copper", also: ["zinc"], company: "other", owners: "29Metals", type: "Underground", status: "Operating", output: "", note: "" },

  // ---------- Lithium ----------
  { name: "Greenbushes", lat: -33.86, lng: 116.06, state: "WA", commodity: "lithium", company: "talison", owners: "Talison: TLEA (Tianqi 51% / IGO 49%) 51% · Albemarle 49%", type: "Open pit", status: "Operating", output: "~1.4–1.5 Mtpa spodumene concentrate capacity", note: "World's largest and highest-grade hard-rock lithium mine." },
  { name: "Pilgangoora", lat: -21.05, lng: 118.9, state: "WA", commodity: "lithium", also: ["other"], company: "pls", owners: "PLS (Pilbara Minerals) 100%", type: "Open pit", status: "Operating", output: "~0.75 Mtpa spodumene (P1000 expansion to ~1 Mtpa)", note: "Also produces tantalite." },
  { name: "Wodgina", lat: -21.17, lng: 118.67, state: "WA", commodity: "lithium", company: "minres", owners: "MinRes 50% · Albemarle 50%", type: "Open pit", status: "Operating", output: "", note: "" },
  { name: "Mt Marion", lat: -31.08, lng: 121.43, state: "WA", commodity: "lithium", company: "minres", owners: "MinRes 50% · Ganfeng 50%", type: "Open pit → underground", status: "Operating", output: "", note: "" },
  { name: "Kathleen Valley", lat: -27.4, lng: 120.65, state: "WA", commodity: "lithium", company: "other", owners: "Liontown Resources", type: "Underground (transitioning)", status: "Ramping up", output: "", note: "Hybrid wind/solar/battery powered." },
  { name: "Mt Holland (Covalent)", lat: -32.1, lng: 119.77, state: "WA", commodity: "lithium", company: "other", owners: "SQM 50% · Wesfarmers 50%", type: "Open pit", status: "Operating", output: "", note: "Integrated with Kwinana lithium hydroxide refinery." },

  // ---------- Nickel ----------
  { name: "Mt Keith (Nickel West)", lat: -27.23, lng: 120.55, state: "WA", commodity: "nickel", company: "bhp", owners: "BHP 100%", type: "Open pit", status: "Suspended (Oct 2024)", output: "", note: "Nickel West placed in temporary suspension amid oversupply from Indonesia." },
  { name: "Leinster (Nickel West)", lat: -27.85, lng: 120.7, state: "WA", commodity: "nickel", company: "bhp", owners: "BHP 100%", type: "Underground + concentrator", status: "Suspended (Oct 2024)", output: "", note: "" },
  { name: "Murrin Murrin", lat: -28.77, lng: 121.93, state: "WA", commodity: "nickel", also: ["other"], company: "glencore", owners: "Glencore (Minara Resources)", type: "Open pit + HPAL refinery", status: "Operating", output: "Nickel & cobalt metal", note: "High-pressure acid leach (HPAL) of laterite ore." },

  // ---------- Bauxite / Alumina ----------
  { name: "Weipa (Amrun & East Weipa)", lat: -12.68, lng: 141.87, state: "QLD", commodity: "bauxite", company: "rio", owners: "Rio Tinto 100%", type: "Strip mining", status: "Operating", output: "~35 Mtpa bauxite", note: "Ships to Gladstone refineries and to China." },
  { name: "Gove", lat: -12.25, lng: 136.82, state: "NT", commodity: "bauxite", company: "rio", owners: "Rio Tinto", type: "Strip mining", status: "Operating", output: "", note: "Refinery closed 2014; bauxite exports continue toward end of mine life." },
  { name: "Huntly", lat: -32.6, lng: 116.1, state: "WA", commodity: "bauxite", company: "alcoa", owners: "Alcoa", type: "Strip mining", status: "Operating", output: "Among the world's largest bauxite mines", note: "Feeds Pinjarra refinery; jarrah forest rehabilitation scrutiny." },
  { name: "Willowdale", lat: -32.95, lng: 116.0, state: "WA", commodity: "bauxite", company: "alcoa", owners: "Alcoa", type: "Strip mining", status: "Operating", output: "", note: "Feeds Wagerup refinery." },
  { name: "Worsley Alumina", lat: -33.25, lng: 116.07, state: "WA", commodity: "bauxite", company: "s32", owners: "South32 86% · Japan Alumina · Sojitz", type: "Strip mine + refinery", status: "Operating", output: "~4 Mtpa alumina", note: "Bauxite from Boddington Bauxite Mine via 51 km conveyor." },

  // ---------- Zinc / Lead / Silver ----------
  { name: "McArthur River", lat: -16.43, lng: 136.08, state: "NT", commodity: "zinc", company: "glencore", owners: "Glencore", type: "Open pit", status: "Operating", output: "One of the world's largest zinc mines", note: "Concentrate trucked to Bing Bong port then barged." },
  { name: "Cannington", lat: -21.86, lng: 140.92, state: "QLD", commodity: "zinc", company: "s32", owners: "South32 100%", type: "Underground", status: "Operating", output: "One of the world's largest silver & lead mines", note: "" },
  { name: "Dugald River", lat: -20.24, lng: 140.18, state: "QLD", commodity: "zinc", company: "other", owners: "MMG", type: "Underground", status: "Operating", output: "", note: "" },
  { name: "George Fisher", lat: -20.55, lng: 139.48, state: "QLD", commodity: "zinc", company: "glencore", owners: "Glencore (Mount Isa)", type: "Underground", status: "Operating", output: "", note: "" },
  { name: "Broken Hill", lat: -31.95, lng: 141.47, state: "NSW", commodity: "zinc", company: "other", owners: "Perilya", type: "Underground", status: "Operating", output: "", note: "Birthplace of BHP (1885)." },
  { name: "Rosebery", lat: -41.78, lng: 145.53, state: "TAS", commodity: "zinc", company: "other", owners: "MMG", type: "Underground", status: "Operating", output: "", note: "" },

  // ---------- Uranium ----------
  { name: "Four Mile / Beverley", lat: -30.1, lng: 139.64, state: "SA", commodity: "uranium", company: "other", owners: "Heathgate Resources (Quasar)", type: "In-situ recovery (ISR)", status: "Operating", output: "", note: "" },
  { name: "Honeymoon", lat: -31.75, lng: 140.65, state: "SA", commodity: "uranium", company: "other", owners: "Boss Energy", type: "In-situ recovery (ISR)", status: "Operating", output: "Restarted 2024", note: "" },

  // ---------- Rare earths ----------
  { name: "Mt Weld", lat: -28.86, lng: 122.55, state: "WA", commodity: "rare", company: "lynas", owners: "Lynas Rare Earths 100%", type: "Open pit + concentrator", status: "Operating", output: "NdPr feedstock for ~10.5–12 ktpa", note: "One of the world's richest rare earth deposits." },
  { name: "Eneabba Refinery", lat: -29.82, lng: 115.27, state: "WA", commodity: "rare", also: ["sands"], company: "iluka", owners: "Iluka Resources (A$1.65B govt loan)", type: "Refinery (from monazite stockpile)", status: "Under construction", output: "", note: "Australia's first fully integrated rare earths refinery." },
  { name: "Nolans", lat: -22.58, lng: 133.25, state: "NT", commodity: "rare", company: "other", owners: "Arafura Rare Earths", type: "Open pit + refinery", status: "Development", output: "", note: "" },
  { name: "Browns Range", lat: -18.86, lng: 128.95, state: "WA", commodity: "rare", company: "other", owners: "Northern Minerals", type: "Open pit (pilot)", status: "Development", output: "", note: "Heavy rare earths (dysprosium, terbium)." },

  // ---------- Manganese ----------
  { name: "GEMCO (Groote Eylandt)", lat: -13.98, lng: 136.45, state: "NT", commodity: "manganese", company: "s32", owners: "South32 60% · Anglo American 40%", type: "Open pit (strip)", status: "Operating", output: "~5 Mtpa manganese ore", note: "Transhipped via barges; cyclone Megan damage in 2024." },
  { name: "Woodie Woodie", lat: -21.65, lng: 121.2, state: "WA", commodity: "manganese", company: "other", owners: "Consolidated Minerals", type: "Open pit", status: "Operating", output: "", note: "" },

  // ---------- Mineral sands ----------
  { name: "Jacinth-Ambrosia", lat: -31.73, lng: 132.18, state: "SA", commodity: "sands", company: "iluka", owners: "Iluka Resources", type: "Dry / dredge mining", status: "Operating", output: "World-class zircon", note: "" },
  { name: "Cataby", lat: -30.75, lng: 115.55, state: "WA", commodity: "sands", company: "iluka", owners: "Iluka Resources", type: "Dry mining", status: "Operating", output: "Ilmenite → synthetic rutile", note: "" },
  { name: "Cooljarloo", lat: -30.65, lng: 115.4, state: "WA", commodity: "sands", company: "other", owners: "Tronox", type: "Dredge mining", status: "Operating", output: "", note: "" },

  // ---------- Other ----------
  { name: "Renison Bell", lat: -41.79, lng: 145.44, state: "TAS", commodity: "other", company: "other", owners: "Bluestone Mines (Metals X JV)", type: "Underground", status: "Operating", output: "Australia's largest tin mine", note: "" },
  { name: "Argyle (diamonds)", lat: -16.71, lng: 128.4, state: "WA", commodity: "other", company: "rio", owners: "Rio Tinto", type: "Open pit → block cave", status: "Closed (2020)", output: "Formerly ~90% of world pink diamonds", note: "Now in closure and rehabilitation." },
];

const LNG = [
  { name: "North West Shelf (Karratha Gas Plant)", lat: -20.6, lng: 116.78, owners: "Woodside (operator) JV", capacity: "16.9 Mtpa", note: "Australia's oldest LNG project (1989); repurposing as a tolling hub." },
  { name: "Pluto LNG / Scarborough", lat: -20.66, lng: 116.66, owners: "Woodside", capacity: "4.9 Mtpa + Train 2 (Scarborough gas)", note: "" },
  { name: "Gorgon (Barrow Island)", lat: -20.79, lng: 115.45, owners: "Chevron 47% · ExxonMobil · Shell", capacity: "15.6 Mtpa", note: "Includes one of the world's largest CO₂ injection projects." },
  { name: "Wheatstone (Ashburton North)", lat: -21.72, lng: 115.05, owners: "Chevron (operator)", capacity: "8.9 Mtpa", note: "" },
  { name: "Ichthys LNG (Bladin Point)", lat: -12.55, lng: 130.9, owners: "INPEX (operator) · TotalEnergies", capacity: "8.9 Mtpa", note: "889 km subsea pipeline from the Browse Basin." },
  { name: "Darwin LNG", lat: -12.5, lng: 130.86, owners: "Santos (operator)", capacity: "3.7 Mtpa", note: "Backfill from Barossa gas field." },
  { name: "Prelude FLNG", lat: -13.79, lng: 123.32, owners: "Shell · INPEX · KOGAS · CPC", capacity: "3.6 Mtpa", note: "Largest floating facility ever built." },
  { name: "Curtis Island (QCLNG · APLNG · GLNG)", lat: -23.77, lng: 151.23, owners: "Shell · Origin/ConocoPhillips/Sinopec · Santos", capacity: "~25 Mtpa combined", note: "Coal seam gas from the Surat and Bowen basins." },
];

const PORTS = [
  { name: "Port Hedland", lat: -20.31, lng: 118.58, volume: ">550 Mt/yr", commodities: ["iron", "lithium", "manganese"], note: "World's largest bulk export port; BHP, Fortescue, Roy Hill and juniors." },
  { name: "Dampier", lat: -20.66, lng: 116.71, volume: "~170 Mt/yr", commodities: ["iron", "lng"], note: "Rio Tinto Parker Point & East Intercourse Island." },
  { name: "Cape Lambert (Port Walcott)", lat: -20.59, lng: 117.18, volume: "~160 Mt/yr", commodities: ["iron"], note: "Rio Tinto / Robe River." },
  { name: "Port of Ashburton (Onslow)", lat: -21.67, lng: 115.03, volume: "35 Mtpa design (Onslow Iron)", commodities: ["iron", "lng"], note: "Transhipping to capesize vessels offshore." },
  { name: "Geraldton", lat: -28.77, lng: 114.6, volume: "~15 Mt/yr", commodities: ["iron", "sands"], note: "Mid West iron ore, grain, mineral sands." },
  { name: "Esperance", lat: -33.86, lng: 121.89, volume: "", commodities: ["iron", "nickel", "lithium"], note: "Goldfields outlet." },
  { name: "Kwinana / Fremantle", lat: -32.2, lng: 115.77, volume: "", commodities: ["bauxite", "nickel", "lithium"], note: "Alumina, nickel and lithium hydroxide refineries." },
  { name: "Bunbury", lat: -33.32, lng: 115.65, volume: "~18 Mt/yr", commodities: ["bauxite", "lithium"], note: "Alumina (Worsley, Wagerup) and spodumene (Greenbushes)." },
  { name: "Hay Point & Dalrymple Bay", lat: -21.28, lng: 149.3, volume: "~100+ Mt/yr", commodities: ["coal"], note: "World's largest metallurgical coal export hub; BMA's Hay Point." },
  { name: "Abbot Point", lat: -19.88, lng: 148.08, volume: "~30 Mt/yr", commodities: ["coal"], note: "Bowen Basin north and Galilee (Carmichael) coal." },
  { name: "Gladstone", lat: -23.84, lng: 151.25, volume: "~120 Mt/yr", commodities: ["coal", "bauxite", "lng"], note: "Coal (RG Tanna), alumina refineries, Boyne smelter, Curtis Island LNG." },
  { name: "Newcastle", lat: -32.92, lng: 151.79, volume: "~160 Mt/yr", commodities: ["coal"], note: "World's largest thermal coal export port." },
  { name: "Port Kembla", lat: -34.47, lng: 150.9, volume: "", commodities: ["coal", "iron"], note: "Illawarra coking coal and BlueScope steelworks." },
  { name: "Townsville", lat: -19.25, lng: 146.83, volume: "", commodities: ["copper", "zinc"], note: "Mt Isa copper/zinc, copper refinery." },
  { name: "Darwin", lat: -12.47, lng: 130.85, volume: "", commodities: ["lng", "manganese"], note: "" },
  { name: "Whyalla", lat: -33.03, lng: 137.58, volume: "", commodities: ["iron"], note: "Steelworks and Middleback iron ore." },
  { name: "Port Adelaide / Outer Harbor", lat: -34.8, lng: 138.48, volume: "", commodities: ["copper", "uranium"], note: "Olympic Dam copper cathode & uranium oxide (via containers)." },
];

// Simplified rail corridors (approximate alignments).
const RAIL = [
  { name: "BHP Mt Newman railway", owner: "bhp", color: "#f97316", path: [[-20.31, 118.58], [-20.9, 118.75], [-21.6, 119.0], [-22.4, 119.45], [-23.36, 119.73], [-23.38, 120.1]] },
  { name: "BHP Goldsworthy/Yandi–MAC branch", owner: "bhp", color: "#f97316", path: [[-22.4, 119.45], [-22.73, 119.05], [-22.95, 118.95]] },
  { name: "Rio Tinto Hamersley line (AutoHaul)", owner: "rio", color: "#ef4444", path: [[-20.66, 116.71], [-21.2, 116.9], [-21.9, 117.3], [-22.47, 117.32], [-22.71, 117.79], [-23.2, 117.67]] },
  { name: "Rio Tinto Robe line (AutoHaul)", owner: "rio", color: "#ef4444", path: [[-20.59, 117.18], [-21.2, 117.6], [-22.0, 118.2], [-23.18, 118.73], [-22.98, 119.28], [-22.52, 119.07]] },
  { name: "Fortescue railway", owner: "fmg", color: "#0284c7", path: [[-20.31, 118.6], [-20.9, 118.95], [-21.7, 119.3], [-22.3, 119.43], [-22.38, 119.8]] },
  { name: "Fortescue Solomon–Eliwana spur", owner: "fmg", color: "#0284c7", path: [[-21.7, 119.3], [-21.95, 118.6], [-22.17, 117.9], [-22.42, 116.9]] },
  { name: "Roy Hill railway", owner: "hancock", color: "#b45309", path: [[-20.33, 118.62], [-21.0, 119.2], [-21.8, 119.7], [-22.62, 119.96]] },
  { name: "Onslow Iron private haul road", owner: "minres", color: "#a855f7", dash: "6 6", path: [[-22.1, 116.1], [-21.9, 115.6], [-21.67, 115.03]] },
  { name: "Goonyella coal system", owner: "aurizon", color: "#64748b", path: [[-21.28, 149.3], [-21.45, 148.8], [-21.6, 148.3], [-21.75, 147.97], [-22.12, 148.05], [-22.42, 148.28]] },
  { name: "Blackwater coal system", owner: "aurizon", color: "#64748b", path: [[-23.84, 151.25], [-23.55, 150.5], [-23.58, 149.6], [-23.6, 148.88]] },
  { name: "Newlands / GAPE system", owner: "aurizon", color: "#64748b", path: [[-19.88, 148.08], [-20.6, 147.9], [-21.2, 148.2], [-21.48, 148.38]] },
  { name: "Carmichael rail (Bravus)", owner: "other", color: "#64748b", path: [[-22.05, 146.32], [-21.4, 147.3], [-20.85, 147.75], [-20.6, 147.9]] },
  { name: "Hunter Valley coal chain", owner: "artc", color: "#64748b", path: [[-32.92, 151.79], [-32.73, 151.55], [-32.55, 151.17], [-32.27, 150.89], [-32.3, 150.3], [-32.28, 149.73]] },
  { name: "Gunnedah Basin line", owner: "artc", color: "#64748b", path: [[-32.27, 150.89], [-31.4, 150.55], [-30.98, 150.25], [-30.52, 150.3], [-30.33, 149.85]] },
  { name: "Mount Isa line", owner: "qr", color: "#3b82f6", path: [[-20.73, 139.49], [-20.72, 140.5], [-20.73, 143.14], [-20.07, 146.26], [-19.25, 146.83]] },
];

const ROCS = [
  { name: "Rio Tinto Operations Centre", lat: -31.94, lng: 115.9, company: "rio", targets: [[-22.71, 117.79], [-22.52, 119.07], [-23.18, 118.73], [-20.66, 116.71]], note: "Remotely runs 17 mines, 4 port terminals and the AutoHaul rail network." },
  { name: "BHP Integrated Remote Operations Centre", lat: -31.97, lng: 115.86, company: "bhp", targets: [[-23.36, 119.67], [-22.98, 118.9], [-23.38, 120.1], [-20.31, 118.58]], note: "Plans and controls the mine-rail-port chain for WAIO." },
  { name: "Fortescue Hive", lat: -31.93, lng: 115.84, company: "fmg", targets: [[-22.3, 119.43], [-22.38, 119.8], [-22.17, 117.9], [-22.42, 116.9]], note: "Integrated operations centre in Perth's East Perth." },
  { name: "Roy Hill Remote Operations Centre", lat: -31.96, lng: 115.83, company: "hancock", targets: [[-22.62, 119.96], [-20.33, 118.62]], note: "Mine-to-ship control from Perth." },
];
