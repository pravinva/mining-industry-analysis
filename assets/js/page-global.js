const INVESTORS = [
  { n: "Mitsubishi Corp", country: "Japan", lat: 35.68, lng: 139.76, color: "#f8fafc", stakes: [["BMA met coal (50%)", -22.25, 148.19]] },
  { n: "Mitsui & Co", country: "Japan", lat: 35.69, lng: 139.77, color: "#f8fafc", stakes: [["BHP WAIO JVs (7%)", -23.36, 119.67], ["Robe River JV", -23.18, 118.73]] },
  { n: "Itochu", country: "Japan", lat: 35.67, lng: 139.72, color: "#f8fafc", stakes: [["Mt Newman JV (8%)", -23.36, 119.67], ["Maules Creek", -30.52, 150.3]] },
  { n: "Nippon Steel", country: "Japan", lat: 35.68, lng: 139.75, color: "#f8fafc", stakes: [["Robe River JV", -23.18, 118.73], ["Blackwater stake", -23.6, 148.88]] },
  { n: "Marubeni", country: "Japan", lat: 35.69, lng: 139.75, color: "#f8fafc", stakes: [["Roy Hill (15%)", -22.62, 119.96]] },
  { n: "INPEX", country: "Japan", lat: 35.66, lng: 139.73, color: "#f8fafc", stakes: [["Ichthys LNG (operator)", -12.55, 130.9]] },
  { n: "POSCO", country: "South Korea", lat: 36.02, lng: 129.36, color: "#3b82f6", stakes: [["Roy Hill (12.5%)", -22.62, 119.96], ["Onslow Iron", -22.1, 116.1]] },
  { n: "China Steel", country: "Taiwan", lat: 22.54, lng: 120.33, color: "#22c55e", stakes: [["Roy Hill (2.5%)", -22.62, 119.96]] },
  { n: "Formosa Plastics", country: "Taiwan", lat: 25.05, lng: 121.53, color: "#22c55e", stakes: [["Iron Bridge (31%)", -21.55, 118.95]] },
  { n: "China Baowu", country: "China", lat: 31.23, lng: 121.47, color: "#ef4444", stakes: [["Western Range JV", -23.3, 117.6], ["Onslow Iron", -22.1, 116.1]] },
  { n: "Tianqi Lithium", country: "China", lat: 30.66, lng: 104.07, color: "#ef4444", stakes: [["Greenbushes (via TLEA)", -33.86, 116.06]] },
  { n: "Yankuang Energy", country: "China", lat: 35.4, lng: 116.97, color: "#ef4444", stakes: [["Yancoal (majority)", -32.32, 149.8]] },
  { n: "CITIC Pacific", country: "China / HK", lat: 22.28, lng: 114.16, color: "#ef4444", stakes: [["Sino Iron", -21.1, 116.17]] },
  { n: "Ansteel", country: "China", lat: 41.11, lng: 122.99, color: "#ef4444", stakes: [["Karara", -29.18, 116.73]] },
  { n: "MMG (China Minmetals)", country: "China", lat: 39.9, lng: 116.4, color: "#ef4444", stakes: [["Dugald River", -20.24, 140.18], ["Rosebery", -41.78, 145.53]] },
  { n: "Ganfeng Lithium", country: "China", lat: 27.81, lng: 114.92, color: "#ef4444", stakes: [["Mt Marion (50%)", -31.08, 121.43]] },
  { n: "Adani Group", country: "India", lat: 23.02, lng: 72.57, color: "#f97316", stakes: [["Carmichael", -22.05, 146.32]] },
  { n: "Albemarle", country: "USA", lat: 35.23, lng: -80.84, color: "#a855f7", stakes: [["Greenbushes (49%)", -33.86, 116.06], ["Wodgina (50%)", -21.17, 118.67]] },
  { n: "Newmont", country: "USA", lat: 39.74, lng: -104.99, color: "#a855f7", stakes: [["Boddington", -32.75, 116.37], ["Cadia", -33.46, 148.99], ["Tanami", -19.98, 129.72]] },
  { n: "Alcoa", country: "USA", lat: 40.44, lng: -79.99, color: "#a855f7", stakes: [["Huntly & Willowdale", -32.6, 116.1]] },
  { n: "Chevron", country: "USA", lat: 29.76, lng: -95.37, color: "#a855f7", stakes: [["Gorgon", -20.79, 115.45], ["Wheatstone", -21.72, 115.05]] },
  { n: "Glencore", country: "Switzerland", lat: 47.19, lng: 8.53, color: "#e8a23b", stakes: [["NSW & QLD coal", -32.33, 150.63], ["Mount Isa", -20.73, 139.49], ["McArthur River", -16.43, 136.08], ["Murrin Murrin", -28.77, 121.93]] },
  { n: "Anglo American", country: "United Kingdom", lat: 51.5, lng: -0.14, color: "#e8a23b", stakes: [["Moranbah North", -21.92, 148.03], ["GEMCO (40%)", -13.98, 136.45]] },
  { n: "Shell", country: "United Kingdom", lat: 51.5, lng: -0.12, color: "#e8a23b", stakes: [["Prelude FLNG", -13.79, 123.32], ["QCLNG", -23.77, 151.23]] },
  { n: "Gold Fields", country: "South Africa", lat: -26.2, lng: 28.05, color: "#14b8a6", stakes: [["St Ives, Agnew, Granny Smith, Gruyere", -31.22, 121.68]] },
  { n: "AngloGold Ashanti", country: "South Africa / USA", lat: -26.15, lng: 28.0, color: "#14b8a6", stakes: [["Tropicana (70%)", -29.24, 124.55]] },
  { n: "Agnico Eagle", country: "Canada", lat: 43.65, lng: -79.38, color: "#facc15", stakes: [["Fosterville", -36.7, 144.5]] },
  { n: "SQM", country: "Chile", lat: -33.45, lng: -70.66, color: "#facc15", stakes: [["Mt Holland (50%)", -32.1, 119.77]] },
];

document.addEventListener("DOMContentLoaded", () => {
  const map = makeMap("worldMap", { center: [5, 60], zoom: 2, minZoom: 2 });
  const layer = L.layerGroup().addTo(map);
  const AU = [-25.5, 134];
  let view = "out";
  const activeCos = new Set(COMPANIES.map((c) => c.id));

  const outbound = COMPANIES.filter((c) => c.global.length);

  function chips() {
    if (view === "out") {
      $("#coChips").style.display = "";
      $("#coChips").innerHTML = outbound.map((c) => `<span class="chip ${activeCos.has(c.id) ? "" : "off"}" data-id="${c.id}"><span class="dot" style="background:${c.color}"></span>${c.name}</span>`).join("");
      $$("#coChips .chip").forEach((ch) => ch.addEventListener("click", () => {
        const id = ch.dataset.id;
        activeCos.has(id) ? activeCos.delete(id) : activeCos.add(id);
        draw();
      }));
    } else {
      $("#coChips").style.display = "none";
    }
  }

  function draw() {
    chips();
    layer.clearLayers();
    if (view === "out") {
      $("#viewNote").textContent = "Lines link each company's Australian base to its major overseas operations, projects, JV partners and hubs. Marker colour shows the commodity.";
      L.circleMarker(AU, { radius: 14, color: "#fff", weight: 2, fillColor: "#e8a23b", fillOpacity: 0.85 }).bindTooltip("Australia", { permanent: true, direction: "bottom" }).addTo(layer);
      outbound.filter((c) => activeCos.has(c.id)).forEach((c) => {
        c.global.forEach((g) => {
          L.polyline([AU, [g.lat, g.lng]], { color: c.color, weight: 1.4, opacity: 0.55 }).addTo(layer);
          L.circleMarker([g.lat, g.lng], { radius: 6, color: c.color, weight: 2, fillColor: COMMODITIES[g.c]?.color || "#fff", fillOpacity: 0.95 })
            .bindPopup(`<b>${g.site}</b><br>${g.country}<br><span class="muted">Company:</span> ${c.name}<br>${COMMODITIES[g.c]?.label || ""}`)
            .addTo(layer);
        });
      });
    } else {
      $("#viewNote").textContent = "Lines link each foreign investor's headquarters to the Australian mines and LNG projects in which it holds stakes. Colour shows the investor's home region.";
      INVESTORS.forEach((inv) => {
        L.circleMarker([inv.lat, inv.lng], { radius: 7, color: "#0b1020", weight: 1.5, fillColor: inv.color, fillOpacity: 0.95 })
          .bindPopup(`<b>${inv.n}</b> (${inv.country})<br>${inv.stakes.map((s) => "• " + s[0]).join("<br>")}`)
          .addTo(layer);
        inv.stakes.forEach(([name, lat, lng]) => {
          L.polyline([[inv.lat, inv.lng], [lat, lng]], { color: inv.color, weight: 1.3, opacity: 0.5 }).addTo(layer);
          L.circleMarker([lat, lng], { radius: 4, color: inv.color, weight: 1, fillColor: inv.color, fillOpacity: 0.9 }).bindTooltip(`${name} ← ${inv.n}`).addTo(layer);
        });
      });
    }
  }

  $$("#viewTabs .tab").forEach((t) => t.addEventListener("click", () => {
    view = t.dataset.v;
    $$("#viewTabs .tab").forEach((x) => x.classList.toggle("active", x === t));
    draw();
  }));
  draw();
  map.fitBounds([[-50, -130], [65, 160]]);

  const mx = Math.max(...WORLD_SHARE.map((w) => w.share));
  $("#share").innerHTML = WORLD_SHARE.map((w) => `<div class="hbar"><div>${commodityDot(w.key)} ${w.c}</div><div class="track"><div class="fill" style="width:${(w.share / mx) * 100}%;background:${COMMODITIES[w.key].color}"></div></div><div>~${w.share}% <small class="muted">${w.rank}</small></div></div>`).join("");

  const regionOf = (g) => {
    const { lat, lng } = g;
    if (lng < -30) return lat > 15 ? "North America" : "Latin America";
    if (lng < 60 && lat < 35) return "Africa & Middle East";
    if (lng < 60) return "Europe & Central Asia";
    return "Asia-Pacific";
  };
  const regions = ["North America", "Latin America", "Africa & Middle East", "Europe & Central Asia", "Asia-Pacific"];
  $("#footprint").innerHTML = `<tr><th>Company</th><th>HQ</th>${regions.map((r) => `<th>${r}</th>`).join("")}</tr>` +
    COMPANIES.map((c) => {
      const cnt = Object.fromEntries(regions.map((r) => [r, c.global.filter((g) => regionOf(g) === r).length]));
      return `<tr><td><a href="companies.html#${c.id}"><span class="dot" style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${c.color};margin-right:6px"></span>${c.name}</a></td><td class="muted">${c.hq}</td>${regions.map((r) => `<td style="text-align:center">${cnt[r] ? `<b>${cnt[r]}</b>` : "<span class='muted'>–</span>"}</td>`).join("")}</tr>`;
    }).join("");

  $("#investors").innerHTML = `<tr><th>Investor</th><th>Home country</th><th>Australian stakes</th></tr>` +
    INVESTORS.map((i) => `<tr><td><b>${i.n}</b></td><td><span class="dot" style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${i.color};margin-right:6px"></span>${i.country}</td><td>${i.stakes.map((s) => s[0]).join(" · ")}</td></tr>`).join("");
});
