(function () {
  const $ = id => document.getElementById(id); let hideT = null, last = '';
  const q = new URLSearchParams(location.search);
  function fit() { const k = Math.min(innerWidth / 1080, innerHeight / 1920); const st = $('stage'); st.style.transform = 'scale(' + k + ')'; }
  addEventListener('resize', fit); fit();
  function show(id, on) { $(id).classList.toggle('oculto', !on); }
  function render(s) {
    const sig = JSON.stringify(s); if (sig === last) return; last = sig;
    $('fondo').className = s.fondo === 'transparente' ? '' : s.fondo;
    $('rotulo').textContent = s.rotulo.texto; show('rotulo', s.rotulo.visible && s.rotulo.texto);
    $('pregunta').textContent = s.pregunta.texto; show('pregunta', s.pregunta.visible && s.pregunta.texto);
    const p = Live.porcentajes(s.votos); const box = $('resultados'); box.textContent = '';
    Live.ISLAS.forEach(i => { const f = document.createElement('div'); f.className = 'fila';
      const n = document.createElement('span'); n.className = 'n'; n.textContent = i;
      const b = document.createElement('span'); b.className = 'b'; const bi = document.createElement('i'); bi.style.width = p[i] + '%'; b.appendChild(bi);
      const pc = document.createElement('span'); pc.className = 'p'; pc.textContent = s.votos[i] + ' · ' + p[i] + '%'; f.append(n, b, pc); box.appendChild(f); });
    show('resultados', s.resultados.visible);
    const r = Live.REACCIONES.find(x => x.id === s.rubia.id);
    clearTimeout(hideT);
    if (r && Date.now() - s.rubia.ts < 6000) { $('rubiaTxt').textContent = r.emoji + ' ' + r.texto; show('rubia', true); hideT = setTimeout(() => show('rubia', false), 6000 - (Date.now() - s.rubia.ts)); } else show('rubia', false);
    show('pausa', s.pausa);
  }
  render(Live.load()); Live.listen(render);
  setInterval(() => Live.ping('escena'), 2000); Live.ping('escena');
  window.__escena = { render };
})();
