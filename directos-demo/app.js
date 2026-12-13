(function () {
  const L = window.DemoLogic, $ = id => document.getElementById(id);
  const S = { f: 'finca', tomas: [], finca: L.newFinca(), race: L.newRace(7), clinic: L.newClinic(), sub: null, subUntil: 0, sel: 3, timer: null };
  window.__demo = S; // para pruebas
  const FORMATOS = { finca: 'toma1-finca', carrera: 'toma2-carrera', consultorio: 'toma3-consultorio' };
  const tomaActual = () => S.tomas.find(t => t.id === FORMATOS[S.f]);

  function log(t) { const li = document.createElement('li'); li.textContent = t; $('log').prepend(li); say(t); }
  function say(t) { S.sub = t; S.subUntil = performance.now() + 4000; $('subtxt').textContent = t; }
  function btn(txt, fn, id) { const b = document.createElement('button'); b.textContent = txt; if (id) b.id = id; b.onclick = fn; $('controles').appendChild(b); return b; }

  function render() {
    const f = S.f, h = $('hud'); h.innerHTML = '';
    if (f === 'finca') {
      const F = S.finca; const m = (n, v) => '<div>' + n + ' ' + Math.round(v) + '<div class="bar"><i style="width:' + v + '%"></i></div></div>';
      h.innerHTML = '<div class="box">' + m('Comida', F.comida) + m('Agua', F.agua) + m('Ánimo', F.animo) + '<div>Fuego: ' + (F.fuego ? 'sí' : 'no') + ' · Tiempo: ' + F.tiempo + '</div></div>';
    } else if (f === 'carrera') {
      const R = S.race; let s = '<div class="box"><b>' + (R.winner ? '🏁 Gana ' + R.winner : R.running ? 'En carrera' : 'Lista para salir') + '</b> · viento ' + R.viento.toFixed(0) + 's · calima ' + R.calima.toFixed(0) + 's';
      R.goats.forEach(g => { s += '<div class="track"><i style="left:' + (g.pos * 0.97) + '%"></i><span>' + (g.id === S.sel ? '▶ ' : '') + g.isla + '</span></div>'; });
      h.innerHTML = s + '</div>';
    } else {
      const C = S.clinic; h.innerHTML = '<div class="box"><b>Consultorio</b> · cola: ' + C.cola.length + ' · atendidas: ' + C.hechas.length + ' · descartadas: ' + C.descartadas.length +
        '<div>Ahora: ' + (C.atendiendo ? '«' + C.atendiendo.texto + '» (' + C.atendiendo.user + ')' : '—') + '</div></div>';
    }
  }

  function controles() {
    $('controles').innerHTML = ''; const f = S.f;
    $('ptitle').textContent = { finca: 'Finca de Cho — controles manuales', carrera: 'Carrera de cabras por islas — controles manuales', consultorio: 'Consultorio del porche — controles manuales' }[f];
    if (f === 'finca') {
      [['Dar de comer', 'comida'], ['Dar agua', 'agua'], ['Fuego on/off', 'fuego'], ['Llamar al loro', 'loro'], ['Tiempo: despejado', 'despejado'], ['Tiempo: calima', 'calima'], ['Tiempo: viento', 'viento']]
        .forEach(([t, a]) => btn(t, () => { log(L.fincaAccion(S.finca, a)); render(); }, 'f-' + a));
    } else if (f === 'carrera') {
      btn('Salida', () => { L.raceStart(S.race); log('¡Salida! (simulada)'); }, 'r-salida');
      S.race.goats.forEach(g => btn('Ánimo ' + g.isla, () => { S.sel = g.id; if (L.raceAnimar(S.race, g.id)) log('Ánimo manual a ' + g.isla); render(); }, 'r-animo-' + g.id));
      btn('Viento a favor 5s', () => { L.raceViento(S.race, 5); log('Viento a favor'); }, 'r-viento');
      btn('Calima 5s', () => { L.raceCalima(S.race, 5); log('Calima: van más lentas'); }, 'r-calima');
      btn('Reiniciar', () => { S.race = L.newRace(Date.now() & 0xffff); log('Carrera reiniciada'); render(); }, 'r-reset');
    } else {
      btn('Llega pregunta (simulada)', () => { const q = L.clinicLlega(S.clinic); log('Llega: ' + q.texto); render(); }, 'c-llega');
      btn('Atender', () => { const q = L.clinicAtender(S.clinic); log(q ? 'Atendiendo a ' + q.user : 'No hay pregunta que atender'); render(); }, 'c-atender');
      btn('Cho responde (guion demo)', () => { const r = L.clinicResponder(S.clinic); log(r || 'Nada que responder'); render(); }, 'c-responde');
      btn('Descartar (moderación)', () => { const q = L.clinicDescartar(S.clinic); log(q ? 'Descartada: ' + q.texto : 'Nada que descartar'); render(); }, 'c-descarta');
    }
  }

  function toma() {
    const t = tomaActual(); if (!t) return;
    const v = $('vid'); v.src = t.clip_referencia; v.poster = t.portada || ''; v.muted = !$('orig').checked;
    $('tomaestado').textContent = t.estado;
    $('tomainfo').textContent = 'Clip de referencia (material auténtico ya del repo): ' + t.clip_referencia.replace('../', '') + ' · audio de la toma: ' + (t.audio && t.audio_autorizado ? t.audio : 'PENDIENTE (sin audio autorizado)') + ' · subtítulos de demo: pistas/' + t.id + '.vtt';
    $('aud').hidden = true; $('aud').removeAttribute('src');
  }

  function cambia(f) {
    S.f = f; document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.f === f));
    controles(); toma(); render(); say('Demo: ' + ({ finca: 'finca', carrera: 'carrera', consultorio: 'consultorio' }[f]));
  }

  document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => cambia(b.dataset.f));
  $('play').onclick = () => { const v = $('vid'); v.paused ? v.play().catch(() => {}) : v.pause(); };
  $('orig').onchange = e => { $('vid').muted = !e.target.checked; };
  $('send').onclick = () => { const v = $('msg').value.trim(); if (!v) return; const li = document.createElement('li'); li.textContent = '💬 espectador_demo: ' + v.slice(0, 140) + ' (simulado)'; $('chat').prepend(li); $('msg').value = ''; };
  $('audiofile').onchange = e => {
    const file = e.target.files[0]; if (!file) return;
    if (!$('autoriza').checked) { log('Marca primero que el audio es original y autorizado; no se carga.'); e.target.value = ''; return; }
    const a = $('aud'); a.src = URL.createObjectURL(file); a.hidden = false; log('Audio local cargado para previsualizar (no sale del navegador).');
  };
  setInterval(() => {
    const dt = 0.1;
    if (S.f === 'carrera') { L.raceTick(S.race, dt); if (S.race.winner && !S._w) { S._w = 1; log('🏁 Gana ' + S.race.winner); } if (!S.race.winner) S._w = 0; }
    if (S.f === 'finca') L.fincaTick(S.finca, dt * 0.2);
    const t = tomaActual(), v = $('vid');
    if (t && !v.paused) { const c = L.cueAt(t.subtitulos_demo, v.currentTime); if (c) { $('subtxt').textContent = c.text; S.subUntil = performance.now() + 300; } }
    if (performance.now() > S.subUntil && v.paused) { /* mantiene el último mensaje */ }
    render();
  }, 100);

  fetch('pistas/tomas.json').then(r => r.json()).then(j => { S.tomas = j.tomas; cambia('finca'); S.ready = true; }).catch(e => { $('tomainfo').textContent = 'No se pudo leer pistas/tomas.json (¿abierto sin servidor?). Usa: python3 -m http.server en la raíz del repo.'; controles(); render(); });
})();
