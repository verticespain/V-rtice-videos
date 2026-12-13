// Genera pistas/<id>.vtt a partir de pistas/tomas.json (para importarlos en un editor).
import fs from 'node:fs'; import { createRequire } from 'node:module';
const L = createRequire(import.meta.url)('../logic.js');
const dir = new URL('../pistas/', import.meta.url);
const j = JSON.parse(fs.readFileSync(new URL('tomas.json', dir)));
for (const t of j.tomas) { fs.writeFileSync(new URL(t.id + '.vtt', dir), L.vtt(t.subtitulos_demo)); console.log('escrito', t.id + '.vtt'); }
