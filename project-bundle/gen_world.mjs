// Schematic WORLD map for scene K (S46, S47). Same data source as gen_map2.mjs (world-atlas 110m, Natural Earth).
// Run: node gen_world.mjs  -> src/worldmap.ts
// Projection: Natural Earth, centred on 40 E so Moscow sits near the middle. Antarctica is left out.
// It is a schematic: no borders are drawn (one merged land shape), no country is lit.
import {readFileSync, writeFileSync} from 'fs';
import {feature, merge} from 'topojson-client';
import {geoNaturalEarth1, geoPath, geoGraticule10} from 'd3-geo';
const topo = JSON.parse(readFileSync('node_modules/world-atlas/countries-110m.json', 'utf8'));
const geoms = topo.objects.countries.geometries.filter((g) => g.properties.name !== 'Antarctica' && g.properties.name !== 'Fr. S. Antarctic Lands');
const land = merge(topo, geoms);
const proj = geoNaturalEarth1().rotate([-40, 0]);
// measure the land with scale 1, then fit it: width 1740 px, top at y 178 (keeps the caption zone free)
proj.scale(1).translate([0, 0]);
const b = geoPath(proj).bounds(land);
const w1 = b[1][0] - b[0][0], h1 = b[1][1] - b[0][1];
const S = Math.min(1740 / w1, 680 / h1);
proj.scale(S).translate([960 - ((b[0][0] + b[1][0]) / 2) * S, 178 - b[0][1] * S]);
const path = geoPath(proj);
const LAND = path(land);
const GRAT = path(geoGraticule10());
const mos = proj([37.62, 55.75]).map((v) => Math.round(v * 10) / 10);
const bb = path.bounds(land).map((p) => p.map(Math.round));
console.log('land bounds', JSON.stringify(bb), 'moscow', mos, 'land chars', LAND.length, 'grat chars', GRAT.length);
writeFileSync('src/worldmap.ts',
  '// Made by gen_world.mjs. Schematic world map (Natural Earth 110m via world-atlas), 1920x1080 px. No borders, no country lit.\n' +
  'export const WORLD_LAND = ' + JSON.stringify(LAND) + ';\n' +
  'export const WORLD_GRAT = ' + JSON.stringify(GRAT) + ';\n' +
  'export const WORLD_MOSCOW: [number, number] = ' + JSON.stringify(mos) + ';\n');
