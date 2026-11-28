import {readFileSync, writeFileSync} from 'fs';
import {feature} from 'topojson-client';
import {geoAzimuthalEqualArea, geoPath, geoCentroid} from 'd3-geo';
const topo = JSON.parse(readFileSync('node_modules/world-atlas/countries-110m.json','utf8'));
const fc = feature(topo, topo.objects.countries);
const W=1920,H=1080;
const proj = geoAzimuthalEqualArea().rotate([-42,-50]).scale(1800).translate([960,560]).clipExtent([[0,0],[W,H]]);
const path = geoPath(proj);
const out = {};
const keep = (f)=>{const [lon,lat]=geoCentroid(f); return lon>-12&&lon<150&&lat>8&&lat<85;};
for (const f of fc.features) {
  const name=f.properties.name; if(!keep(f)) continue;
  const d=path(f); if(!d) continue;
  const c=proj(geoCentroid(f));
  out[name]={d, c: c? [Math.round(c[0]),Math.round(c[1])]:null};
}
const moscow = proj([37.62,55.75]);
const names=Object.keys(out);
console.log(names.length,'countries;', ['Russia','Ukraine','Belarus','Georgia','Armenia','Azerbaijan'].map(n=>n+':'+(out[n]?'ok':'MISSING')).join(' '));
console.log('moscow',moscow.map(Math.round));
writeFileSync('src/mapdata.ts','export const MAP: Record<string,{d:string;c:number[]|null}> = '+JSON.stringify(out)+';\nexport const MOSCOW = '+JSON.stringify(moscow.map(Math.round))+';\n');
const lab = {Russia: proj([50,58]), Ukraine: proj([31.5,49.2]), Belarus: proj([28,53.6]), Caucasus: proj([46.5,41.2])};
console.log('labels', JSON.stringify(Object.fromEntries(Object.entries(lab).map(([k,v])=>[k,v.map(Math.round)]))));
writeFileSync('src/maplabels.ts','export const LABELS: Record<string,number[]> = '+JSON.stringify(Object.fromEntries(Object.entries(lab).map(([k,v])=>[k,v.map(Math.round)])))+';\n');
