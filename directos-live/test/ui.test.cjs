// Requiere: python3 -m http.server 8765 en la raíz del repo
const { chromium } = require('playwright'); const assert = require('node:assert'); const SP = '/tmp/claude-0/s/051218900654/scratchpad/';
const B = 'http://localhost:8765/directos-live/';
(async () => {
  const br = await chromium.launch(); const ctx = await br.newContext({ viewport: { width: 540, height: 960 } });
  const bad = []; await ctx.addInitScript(() => { for (const k of ['getUserMedia']) { if (navigator.mediaDevices) navigator.mediaDevices[k] = () => { window.__mic = true; return Promise.reject(new Error('no')); }; } });
  ctx.on('request', r => { const h = new URL(r.url()).hostname; if (!['localhost', '127.0.0.1'].includes(h)) bad.push(r.url()); });
  const op = await ctx.newPage(), sc = await ctx.newPage(); const errs = [];
  for (const p of [op, sc]) { p.on('pageerror', e => errs.push(String(e))); p.on('console', m => m.type() === 'error' && errs.push(m.text())); }
  await sc.goto(B + 'escena.html'); await op.goto(B + 'operador.html');
  await op.waitForFunction(() => document.getElementById('conexion').textContent.includes('conectada'), null, { timeout: 8000 });
  const vis = async id => (await sc.locator('#' + id).getAttribute('class') || '').indexOf('oculto') < 0;
  // el público no ve controles
  assert.strictEqual(await sc.locator('button,input,select,textarea,a,video,audio').count(), 0, 'escena sin controles ni clips');
  assert.ok(!(await sc.content()).match(/DEMO|Control del presentador/i));
  // operador → escena
  await op.fill('#rotuloIn', 'Hoy: ¿qué isla gana?'); await op.click('#rotuloMostrar'); await sc.waitForFunction(() => document.getElementById('rotulo').textContent.includes('qué isla'));
  assert.ok(await vis('rotulo'));
  await op.fill('#preguntaIn', '¿Mejor isla para el queso?'); await op.click('#preguntaMostrar'); await sc.waitForFunction(() => !document.getElementById('pregunta').classList.contains('oculto')); assert.match(await sc.locator('#pregunta').innerText(), /queso/);
  await op.click('#voto-7-5'); await op.click('#voto-7-1'); await op.click('#voto-3-5'); await op.click('#resMostrar');
  await sc.waitForFunction(() => !document.getElementById('resultados').classList.contains('oculto'));
  const res = await sc.locator('#resultados').innerText(); assert.match(res, /La Graciosa\s+6 · 55%/); assert.match(res, /Tenerife\s+5 · 45%/);
  await op.click('#rubia-risa'); await sc.waitForFunction(() => !document.getElementById('rubia').classList.contains('oculto')); assert.match(await sc.locator('#rubia').innerText(), /La Rubia[\s\S]*Jajaja/i);
  await op.click('#rubiaOff'); await sc.waitForFunction(() => document.getElementById('rubia').classList.contains('oculto'));
  await op.selectOption('#fondo', 'portada-viento'); await sc.waitForFunction(() => document.getElementById('fondo').className === 'portada-viento');
  await op.click('#pausaOn'); await sc.waitForFunction(() => !document.getElementById('pausa').classList.contains('oculto'));
  await sc.screenshot({ path: SP + 'escena-pausa.png' }); await op.click('#pausaOff'); await sc.waitForFunction(() => document.getElementById('pausa').classList.contains('oculto'));
  await sc.screenshot({ path: SP + 'escena.png' });
  // reinicio confirmado: el primer clic no borra; si caduca, tampoco
  await op.click('#reiniciar'); assert.match(await sc.locator('#resultados').innerText(), /La Graciosa\s+6/, 'aún no reiniciado');
  await op.waitForTimeout(5300); assert.ok(await op.locator('#reiniciarOk').isHidden(), 'confirmación caducada'); assert.match(await sc.locator('#resultados').innerText(), /La Graciosa\s+6/);
  await op.click('#reiniciar'); await op.click('#reiniciarOk');
  await sc.waitForFunction(() => /La Graciosa\s+0/.test(document.getElementById('resultados').innerText)); assert.ok(!(await vis('rotulo'))); assert.ok(!(await vis('pregunta')));
  // recarga de escena recupera el estado (OBS reabre)
  await op.click('#voto-0-5'); await sc.reload(); assert.match(await sc.locator('#resultados').innerText(), /El Hierro\s+5/);
  // escena transparente por defecto; sin micrófono ni red externa
  assert.strictEqual(await sc.evaluate(() => getComputedStyle(document.body).backgroundColor), 'rgba(0, 0, 0, 0)');
  assert.ok(!(await sc.evaluate(() => window.__mic)) && !(await op.evaluate(() => window.__mic)), 'no se pide micrófono');
  assert.deepStrictEqual(bad, [], 'sin red externa'); assert.deepStrictEqual(errs, [], 'sin errores');
  console.log('ui OK'); await br.close();
})().catch(e => { console.error(e); process.exit(1); });
