// Requiere servidor estático en la raíz del repo: python3 -m http.server 8765
const { chromium } = require('playwright'); const assert = require('node:assert');
(async () => {
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1100, height: 900 } });
  const ext = []; pg.on('request', r => { const u = new URL(r.url()); if (u.hostname !== 'localhost' && u.hostname !== '127.0.0.1') ext.push(r.url()); });
  const errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await pg.goto('http://localhost:8765/directos-demo/index.html'); await pg.waitForFunction(() => window.__demo && window.__demo.ready);
  const txt = s => pg.locator(s).innerText();
  assert.match(await txt('#banner'), /NO HAY|No hay emisión real/i); assert.match(await txt('#estado-emision'), /NO/); assert.match(await txt('#sello'), /NO EN DIRECTO/);
  // finca
  await pg.click('#f-comida'); await pg.click('#f-fuego'); await pg.click('#f-calima');
  assert.match(await txt('#hud'), /Fuego: sí.*calima/s); assert.match(await txt('#log'), /pienso/);
  assert.match(await pg.locator('#vid').getAttribute('src'), /papas-mojo/);
  // carrera
  await pg.click('[data-f=carrera]'); await pg.click('#r-animo-3'); await pg.click('#r-salida'); await pg.click('#r-viento');
  await pg.waitForTimeout(1500); assert.ok(await pg.evaluate(() => window.__demo.race.goats.some(g => g.pos > 0)), 'avanzan');
  assert.match(await txt('#hud'), /En carrera|Gana/); assert.match(await pg.locator('#vid').getAttribute('src'), /viento/);
  // consultorio
  await pg.click('[data-f=consultorio]'); await pg.click('#c-llega'); await pg.click('#c-atender'); await pg.click('#c-responde');
  assert.match(await txt('#hud'), /atendidas: 1/); assert.match(await txt('#subtxt'), /papas|sal gorda/i); assert.match(await pg.locator('#vid').getAttribute('src'), /calima\.mp4/);
  await pg.fill('#msg', 'hola Cho'); await pg.click('#send'); assert.match(await txt('#chat'), /simulado/);
  // audio: sin confirmar autorización no se carga
  require('fs').writeFileSync('/tmp/claude-0/s/051218900654/scratchpad/x.wav', Buffer.alloc(100));
  await pg.setInputFiles('#audiofile', '/tmp/claude-0/s/051218900654/scratchpad/x.wav');
  assert.ok(await pg.locator('#aud').isHidden(), 'audio no cargado sin autorización'); assert.match(await txt('#log'), /Marca primero/);
  assert.ok(/PENDIENTE/.test(await txt('#tomainfo')));
  // el vídeo de referencia carga de verdad
  const ok = await pg.evaluate(() => new Promise(r => { const v = document.getElementById('vid'); v.readyState >= 1 ? r(v.videoHeight) : v.addEventListener('loadedmetadata', () => r(v.videoHeight)); setTimeout(() => r(-1), 8000); }));
  assert.strictEqual(ok, 1920, 'vídeo cargado 1080x1920');
  await pg.screenshot({ path: '/tmp/claude-0/s/051218900654/scratchpad/ui.png' });
  assert.deepStrictEqual(ext, [], 'sin peticiones externas'); assert.deepStrictEqual(errs, [], 'sin errores de consola');
  console.log('ui OK'); await br.close();
})().catch(e => { console.error(e); process.exit(1); });
