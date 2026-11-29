// Clip polygons for an APPROXIMATE 1922 map (INSTRUCTIONS 0b item 24). Same projection as gen_map2.mjs.
// Run: node gen_map3.mjs  -> src/map1922.ts
import {writeFileSync} from 'fs';
import {geoAzimuthalEqualArea} from 'd3-geo';
const proj = geoAzimuthalEqualArea().rotate([-42, -50]).scale(1800).translate([960, 560]);
// [lon, lat] rings. Straight lon/lat edges are cut into small steps so they bend like the real projection.
const dens = (ring) => {
  const out = [];
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length];
    for (let k = 0; k < 12; k++) out.push([a[0] + ((b[0] - a[0]) * k) / 12, a[1] + ((b[1] - a[1]) * k) / 12]);
  }
  return out;
};
const pts = (ring) => dens(ring).map((p) => proj(p).map((v) => Math.round(v * 10) / 10).join(',')).join(' ');
const CLIPS = {
  // Ukraine SSR 1922: east of the Zbruch / Riga line and the Dniester, north of the Crimean isthmus
  ukr: pts([[27.0, 52.6], [43, 52.6], [43, 46.05], [30.3, 46.05], [29.6, 46.8], [28.9, 47.8], [27.8, 48.45], [26.5, 48.4], [26.1, 48.7], [26.4, 50.0], [27.0, 50.6]]),
  // Crimea (Crimean ASSR inside the RSFSR)
  crimea: pts([[32.3, 46.05], [36.8, 46.05], [36.8, 44.2], [32.3, 44.2]]),
  // Belarus SSR 1922: east of about 27 E
  blr: pts([[27.0, 56.5], [33, 56.5], [33, 51.0], [27.0, 51.0]]),
  // Russia: everything east of 27.5 E (leaves out Kaliningrad)
  rus: pts([[27.5, 85], [180, 85], [180, 40], [27.5, 40]]),
};
writeFileSync('src/map1922.ts', '// Made by gen_map3.mjs. Approximate 1922 clip polygons (px, 1920x1080). Not an exact historical map.\nexport const CLIPS: Record<string, string> = ' + JSON.stringify(CLIPS) + ';\n');
console.log(Object.keys(CLIPS).join(' '), 'written');
