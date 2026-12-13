/* Estado compartido operador → escena. Solo local: BroadcastChannel + localStorage. Sin red, sin cuentas, sin pagos. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Live = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const ISLAS = ['El Hierro', 'La Palma', 'La Gomera', 'Tenerife', 'Gran Canaria', 'Fuerteventura', 'Lanzarote', 'La Graciosa'];
  const REACCIONES = [ // Rubia = la cabra dorada de los episodios. Solo rótulo de texto; no hay arte aislado de ella en el repo.
    { id: 'mee', emoji: '🐐', texto: '¡Meeee!' },
    { id: 'sorda', emoji: '🙉', texto: '(se hace la sorda)' },
    { id: 'brinco', emoji: '✨', texto: '¡Qué brinco!' },
    { id: 'ay', emoji: '🙄', texto: 'Mmm… no sé yo.' },
    { id: 'cari', emoji: '💛', texto: '¡Esa es mi Rubia!' }
  ];
  const FONDOS = ['transparente', 'oscuro', 'portada-papas', 'portada-viento', 'portada-calima']; // portadas = imágenes fijas del repo, no clips
  const MAX = { rotulo: 80, pregunta: 160 };
  const KEY = 'vertice-live-state', CH = 'vertice-live';

  function initial() {
    return { seq: 0, rotulo: { texto: '', visible: false }, pregunta: { texto: '', visible: false },
      votos: Object.fromEntries(ISLAS.map(i => [i, 0])), resultados: { visible: false },
      rubia: { id: null, ts: 0 }, pausa: false, fondo: 'transparente' };
  }
  const txt = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
  // Reductor puro. «reiniciar» exige confirm:true (la confirmación en dos pasos la hace el operador).
  function reduce(s, a) {
    const n = JSON.parse(JSON.stringify(s)); n.seq = s.seq + 1;
    switch (a.type) {
      case 'rotulo': n.rotulo = { texto: txt(a.texto, MAX.rotulo), visible: !!a.visible }; break;
      case 'rotuloVisible': n.rotulo.visible = !!a.visible && n.rotulo.texto !== ''; break;
      case 'pregunta': n.pregunta = { texto: txt(a.texto, MAX.pregunta), visible: !!a.visible }; break;
      case 'preguntaVisible': n.pregunta.visible = !!a.visible && n.pregunta.texto !== ''; break;
      case 'voto': if (!(a.isla in n.votos)) return s; n.votos[a.isla] = Math.max(0, Math.min(99999, n.votos[a.isla] + (a.delta | 0))); break;
      case 'setVoto': if (!(a.isla in n.votos)) return s; n.votos[a.isla] = Math.max(0, Math.min(99999, a.valor | 0)); break;
      case 'resultados': n.resultados.visible = !!a.visible; break;
      case 'rubia': if (a.id !== null && !REACCIONES.some(r => r.id === a.id)) return s; n.rubia = { id: a.id, ts: a.ts || 0 }; break;
      case 'pausa': n.pausa = !!a.valor; break;
      case 'fondo': if (!FONDOS.includes(a.valor)) return s; n.fondo = a.valor; break;
      case 'reiniciar': if (a.confirm !== true) return s; { const f = initial(); f.seq = s.seq + 1; f.fondo = s.fondo; return f; }
      default: return s;
    }
    return n;
  }
  function porcentajes(votos) {
    const t = Object.values(votos).reduce((x, y) => x + y, 0);
    return Object.fromEntries(Object.keys(votos).map(i => [i, t ? Math.round(votos[i] * 100 / t) : 0]));
  }
  function load() { try { const j = JSON.parse(localStorage.getItem(KEY)); if (j && j.votos) { const b = initial(); return Object.assign(b, j, { votos: Object.assign(b.votos, j.votos) }); } } catch (e) {} return initial(); }
  function save(s) { localStorage.setItem(KEY, JSON.stringify(s)); if (typeof BroadcastChannel !== 'undefined') { Live._bc = Live._bc || new BroadcastChannel(CH); Live._bc.postMessage({ k: 'state', s }); } }
  function listen(onState, onPing) {
    if (typeof BroadcastChannel !== 'undefined') { const bc = new BroadcastChannel(CH); bc.onmessage = e => { if (e.data.k === 'state') onState(e.data.s); else if (e.data.k === 'ping' && onPing) onPing(e.data); }; }
    window.addEventListener('storage', e => { if (e.key === KEY && e.newValue) { try { onState(JSON.parse(e.newValue)); } catch (_) {} } });
  }
  function ping(id) { if (typeof BroadcastChannel === 'undefined') return; Live._bc = Live._bc || new BroadcastChannel(CH); Live._bc.postMessage({ k: 'ping', id, t: Date.now() }); }
  const Live = { ISLAS, REACCIONES, FONDOS, MAX, KEY, initial, reduce, porcentajes, load, save, listen, ping };
  return Live;
});
