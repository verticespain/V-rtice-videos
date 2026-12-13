/* Lógica pura de la demo (sin red, sin TikTok, sin pagos). UMD: navegador y Node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.DemoLogic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  function rng(seed) { // mulberry32: determinista para poder testear
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------- Formato 2: carrera de cabras por islas ---------- */
  const ISLAS = ['El Hierro', 'La Palma', 'La Gomera', 'Tenerife', 'Gran Canaria', 'Fuerteventura', 'Lanzarote'];
  function newRace(seed) {
    return {
      rand: rng(seed == null ? 1 : seed), t: 0, running: false, winner: null, viento: 0, calima: 0,
      goats: ISLAS.map((isla, i) => ({ id: i, isla, pos: 0, boost: 0, ani: 0 }))
    };
  }
  function raceStart(r) { if (!r.winner) r.running = true; return r; }
  function raceAnimar(r, id) { // «ánimo» simulado (botón manual, sin regalos reales)
    const g = r.goats[id]; if (!g || r.winner) return false;
    g.boost = Math.min(g.boost + 1.5, 4); g.ani++; return true;
  }
  function raceViento(r, seg) { r.viento = Math.max(0, seg); }
  function raceCalima(r, seg) { r.calima = Math.max(0, seg); }
  function raceTick(r, dt) {
    if (!r.running || r.winner) return r;
    r.t += dt;
    for (const g of r.goats) {
      let v = 5 + r.rand() * 4 + g.boost;
      if (r.viento > 0) v *= 1.3;
      if (r.calima > 0) v *= 0.6;
      g.pos = Math.min(100, g.pos + v * dt);
      g.boost = Math.max(0, g.boost - 2 * dt);
    }
    r.viento = Math.max(0, r.viento - dt); r.calima = Math.max(0, r.calima - dt);
    const w = r.goats.filter(g => g.pos >= 100).sort((a, b) => b.pos - a.pos || a.id - b.id)[0];
    if (w) { r.winner = w.isla; r.running = false; }
    return r;
  }
  function raceRanking(r) { return r.goats.slice().sort((a, b) => b.pos - a.pos || a.id - b.id).map(g => g.isla); }

  /* ---------- Formato 1: finca de Cho ---------- */
  const TIEMPOS = ['despejado', 'calima', 'viento'];
  function newFinca() { return { comida: 50, agua: 50, animo: 50, fuego: false, tiempo: 'despejado', log: [] }; }
  const cl = n => Math.max(0, Math.min(100, n));
  function fincaAccion(f, a) {
    const L = (t) => { f.log.push(t); return t; };
    switch (a) {
      case 'comida': f.comida = cl(f.comida + 20); f.animo = cl(f.animo + 5); return L('Cho echa pienso a la cabra.');
      case 'agua': f.agua = cl(f.agua + 20); return L('Cho llena el bebedero.');
      case 'fuego': f.fuego = !f.fuego; return L(f.fuego ? 'Cho enciende el fuego de la olla.' : 'Cho apaga el fuego.');
      case 'loro': f.animo = cl(f.animo + 10); return L('El loro grita «¡mi niño!».');
      case 'calima': case 'viento': case 'despejado':
        f.tiempo = a; if (a !== 'despejado') f.animo = cl(f.animo - 10); return L('Cambia el tiempo: ' + a + '.');
      default: throw new Error('acción desconocida: ' + a);
    }
  }
  function fincaTick(f, seg) { f.comida = cl(f.comida - seg); f.agua = cl(f.agua - seg * 1.2); if (f.comida < 20 || f.agua < 20) f.animo = cl(f.animo - seg * 0.5); return f; }

  /* ---------- Formato 3: consultorio del porche ---------- */
  const PREGUNTAS = [
    ['espectador_demo_1', '¿Cuánto se cuecen las papas arrugadas?'],
    ['espectador_demo_2', '¿Cómo se quita la calima de la garganta?'],
    ['espectador_demo_3', 'Mi cabra no me hace caso, ¿qué hago?'],
    ['espectador_demo_4', '¿Cuándo sopla más el viento en la playa?']
  ];
  const RESPUESTAS = [ // texto de GUION de demo, no voz real ni consejo profesional
    'Con sal gorda y paciencia, mi niño: hasta que arruguen.',
    'Agüita fresca y a respirar despacio. Para algo serio, al médico de verdad.',
    'A la cabra no se le manda, se le convence. Con cariño y un poco de millo.',
    'Por la tarde, siempre. Sujeta el sombrero.'
  ];
  function newClinic() { return { cola: [], atendiendo: null, hechas: [], descartadas: [], n: 0 }; }
  function clinicLlega(c, idx) {
    const i = idx == null ? c.n % PREGUNTAS.length : idx;
    const q = { id: ++c.n, user: PREGUNTAS[i][0], texto: PREGUNTAS[i][1], resp: RESPUESTAS[i] };
    c.cola.push(q); return q;
  }
  function clinicAtender(c) { if (c.atendiendo || !c.cola.length) return null; c.atendiendo = c.cola.shift(); return c.atendiendo; }
  function clinicResponder(c) { if (!c.atendiendo) return null; const q = c.atendiendo; c.hechas.push(q); c.atendiendo = null; return q.resp; }
  function clinicDescartar(c) { // moderación manual
    const q = c.atendiendo || c.cola.shift(); if (!q) return null;
    if (c.atendiendo === q) c.atendiendo = null; c.descartadas.push(q); return q;
  }

  /* ---------- Subtítulos de demo ---------- */
  function cueAt(cues, t) { return cues.find(c => t >= c.t0 && t < c.t1) || null; }
  function vtt(cues) {
    const f = s => { const ms = Math.round(s * 1000), h = Math.floor(ms / 3600000), m = Math.floor(ms % 3600000 / 60000), x = ms % 60000;
      return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(Math.floor(x / 1000)).padStart(2, '0') + '.' + String(x % 1000).padStart(3, '0'); };
    return 'WEBVTT\n\n' + cues.map((c, i) => (i + 1) + '\n' + f(c.t0) + ' --> ' + f(c.t1) + '\n' + c.text + '\n').join('\n');
  }

  return { rng, ISLAS, newRace, raceStart, raceAnimar, raceViento, raceCalima, raceTick, raceRanking,
    TIEMPOS, newFinca, fincaAccion, fincaTick, PREGUNTAS, RESPUESTAS, newClinic, clinicLlega, clinicAtender, clinicResponder, clinicDescartar, cueAt, vtt };
});
