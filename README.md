# Mining Industry Analysis: Australia

An interactive, static web app covering Australia's mining industry. It is deployable to Vercel with no build step.

## Pages

| Page | What it shows |
| --- | --- |
| `index.html` | Interactive map of ~100 major mines, LNG plants, ports and rail corridors, with filters by commodity, operator, state, status and mining method |
| `companies.html` | Deep dives on 19 operators: Australian assets map, technology, equipment, pit-to-customer chain and global footprint |
| `operations.html` | Mining methods (SVG cross-sections), method mix, Perth remote operations centres map, tech stack, autonomy timeline and equipment catalogue |
| `workforce.html` | Employment by state (bubble map), occupation mix, company size, 2025–2030 hiring outlook, roles in demand, mining engineer shortage |
| `supply-chain.html` | Rail and port map, end-to-end iron ore chain, commodity value chains (onshore vs offshore), seaborne export lanes, destinations, suppliers, risks |
| `global.html` | Outbound footprint of operators and inbound foreign ownership of Australian mines, plus Australia's share of world production |
| `sources.html` | Sources, method notes and how to extend the data |

## Stack

- Plain HTML, CSS and JavaScript
- [Leaflet](https://leafletjs.com/) with CARTO dark basemap tiles
- [Chart.js](https://www.chartjs.org/)

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy

```bash
npx vercel --prod
```

Or import the GitHub repo in the Vercel dashboard (framework preset: **Other**, no build command, output directory `.`).

## Data

All data is in `assets/js/data-*.js`. Figures are approximate and compiled from public sources: Geoscience Australia, the Office of the Chief Economist, ABS, Jobs and Skills Australia, USGS and company reports. See `sources.html`.
