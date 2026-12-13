const assert = require('node:assert'); const L = require('../logic.js');
// carrera: determinista, hay ganador, ánimo adelanta, calima frena
let r = L.newRace(1); L.raceStart(r); for (let i = 0; i < 400 && !r.winner; i++) L.raceTick(r, 0.1);
assert.ok(r.winner && L.ISLAS.includes(r.winner), 'hay ganador');
let r2 = L.newRace(1); L.raceStart(r2); for (let i = 0; i < 400 && !r2.winner; i++) L.raceTick(r2, 0.1); assert.strictEqual(r2.winner, r.winner, 'determinista');
let a = L.newRace(5), b = L.newRace(5); L.raceStart(a); L.raceStart(b); L.raceAnimar(a, 2); L.raceAnimar(a, 2);
for (let i = 0; i < 20; i++) { L.raceTick(a, 0.1); L.raceTick(b, 0.1); } assert.ok(a.goats[2].pos > b.goats[2].pos, 'ánimo adelanta');
let c = L.newRace(5), d = L.newRace(5); L.raceStart(c); L.raceStart(d); L.raceCalima(c, 5); for (let i = 0; i < 20; i++) { L.raceTick(c, 0.1); L.raceTick(d, 0.1); } assert.ok(c.goats[0].pos < d.goats[0].pos, 'calima frena');
assert.strictEqual(L.newRace(1).running, false); L.raceTick(L.newRace(1), 1); // sin salida no avanza
let z = L.newRace(1); L.raceTick(z, 1); assert.ok(z.goats.every(g => g.pos === 0), 'sin salida no avanza');
assert.strictEqual(L.raceAnimar(r, 0), false, 'tras ganar no se anima');
// finca
const f = L.newFinca(); L.fincaAccion(f, 'comida'); assert.strictEqual(f.comida, 70); for (let i = 0; i < 5; i++) L.fincaAccion(f, 'comida'); assert.strictEqual(f.comida, 100, 'tope 100');
L.fincaAccion(f, 'fuego'); assert.strictEqual(f.fuego, true); L.fincaAccion(f, 'calima'); assert.strictEqual(f.tiempo, 'calima');
assert.throws(() => L.fincaAccion(f, 'pagar'), /desconocida/);
// consultorio
const q = L.newClinic(); assert.strictEqual(L.clinicAtender(q), null); L.clinicLlega(q); L.clinicLlega(q);
assert.strictEqual(L.clinicAtender(q).id, 1); assert.strictEqual(L.clinicAtender(q), null, 'solo una a la vez');
assert.ok(L.clinicResponder(q).length > 5); assert.strictEqual(L.clinicResponder(q), null);
L.clinicAtender(q); assert.strictEqual(L.clinicDescartar(q).id, 2); assert.strictEqual(q.hechas.length, 1); assert.strictEqual(q.descartadas.length, 1);
// subtítulos / manifiesto
const j = require('../pistas/tomas.json'); assert.strictEqual(j.tomas.length, 3);
for (const t of j.tomas) { assert.strictEqual(t.audio, null); assert.strictEqual(t.audio_autorizado, false);
  assert.ok(require('fs').existsSync(require('path').join(__dirname, '..', t.clip_referencia)), t.clip_referencia);
  assert.ok(require('fs').existsSync(require('path').join(__dirname, '..', t.portada)), t.portada);
  assert.ok(L.vtt(t.subtitulos_demo).startsWith('WEBVTT')); assert.strictEqual(require('fs').readFileSync(require('path').join(__dirname, '../pistas', t.id + '.vtt'), 'utf8'), L.vtt(t.subtitulos_demo), 'vtt al día'); }
assert.strictEqual(L.cueAt(j.tomas[0].subtitulos_demo, 5).text.slice(0, 5), 'Aquí ');
console.log('logic OK');
