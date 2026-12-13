(function () {
  const $ = id => document.getElementById(id); let S = Live.load(); let lastPing = 0, armT = null;
  function send(a) { S = Live.reduce(S, a); Live.save(S); paint(); }
  const sets = (id, fn) => $(id).addEventListener('click', fn);
  sets('rotuloMostrar', () => send({ type: 'rotulo', texto: $('rotuloIn').value, visible: true }));
  sets('rotuloOcultar', () => send({ type: 'rotuloVisible', visible: false }));
  sets('preguntaMostrar', () => send({ type: 'pregunta', texto: $('preguntaIn').value, visible: true }));
  sets('preguntaOcultar', () => send({ type: 'preguntaVisible', visible: false }));
  sets('resMostrar', () => send({ type: 'resultados', visible: true })); sets('resOcultar', () => send({ type: 'resultados', visible: false }));
  sets('pausaOn', () => send({ type: 'pausa', valor: true })); sets('pausaOff', () => send({ type: 'pausa', valor: false }));
  sets('rubiaOff', () => send({ type: 'rubia', id: null }));
  Live.REACCIONES.forEach(r => { const b = document.createElement('button'); b.textContent = r.emoji + ' ' + r.texto; b.id = 'rubia-' + r.id; b.onclick = () => send({ type: 'rubia', id: r.id, ts: Date.now() }); $('rubias').appendChild(b); });
  Live.FONDOS.forEach(f => { const o = document.createElement('option'); o.value = o.textContent = f; $('fondo').appendChild(o); });
  $('fondo').onchange = e => send({ type: 'fondo', valor: e.target.value });
  Live.ISLAS.forEach((i, k) => { const d = document.createElement('div'); d.className = 'isla';
    d.innerHTML = '<span class="n"></span><button data-d="-1">−1</button><span class="v" id="v' + k + '">0</span><button data-d="1">+1</button><button data-d="5">+5</button>';
    d.querySelector('.n').textContent = i;
    d.querySelectorAll('button').forEach(b => { b.id = 'voto-' + k + '-' + b.dataset.d; b.onclick = () => send({ type: 'voto', isla: i, delta: +b.dataset.d }); }); $('islas').appendChild(d); });
  // Reinicio confirmado en dos pasos: el segundo botón caduca a los 5 s.
  sets('reiniciar', () => { $('reiniciar').hidden = true; $('reiniciarOk').hidden = false; clearTimeout(armT); armT = setTimeout(disarm, 5000); });
  sets('reiniciarOk', () => { disarm(); send({ type: 'reiniciar', confirm: true }); $('rotuloIn').value = $('preguntaIn').value = ''; });
  function disarm() { clearTimeout(armT); $('reiniciar').hidden = false; $('reiniciarOk').hidden = true; }
  function paint() { Live.ISLAS.forEach((i, k) => $('v' + k).textContent = S.votos[i]); $('fondo').value = S.fondo; }
  Live.listen(() => {}, p => { if (p.id === 'escena') lastPing = Date.now(); });
  setInterval(() => { const on = Date.now() - lastPing < 5000; const c = $('conexion'); c.textContent = on ? 'escena: conectada' : 'escena: sin señal'; c.classList.toggle('on', on); }, 1000);
  paint(); Live.save(S);
})();
