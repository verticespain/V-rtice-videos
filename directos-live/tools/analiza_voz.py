#!/usr/bin/env python3
"""Métricas de voz (tono, ritmo, volumen) de audio YA existente. Solo mide; no sintetiza ni clona nada.
Uso: analiza_voz.py a.wav [b.wav ...]   (WAV mono 16 kHz; ver README para extraerlo con ffmpeg)."""
import sys, wave, json, numpy as np

def leer(p):
    with wave.open(p) as w:
        assert w.getframerate() == 16000 and w.getnchannels() == 1, 'se espera WAV mono 16 kHz'
        return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768

def f0(x, sr=16000, fmin=70, fmax=400, hop=0.01, win=0.04):
    n, h = int(win * sr), int(hop * sr); out = []; en = []
    lo, hi = int(sr / fmax), int(sr / fmin)
    for i in range(0, len(x) - n, h):
        s = x[i:i + n] - x[i:i + n].mean(); e = float(np.sqrt((s ** 2).mean())); en.append(e)
        if e < 0.02: out.append(0.0); continue
        ac = np.correlate(s, s, 'full')[n - 1:]; ac = ac / (ac[0] + 1e-9)
        k = lo + int(np.argmax(ac[lo:hi]))
        out.append(sr / k if ac[k] > 0.4 else 0.0)
    return np.array(out), np.array(en)

def metricas(p):
    x = leer(p); f, en = f0(x); v = f[f > 0]
    umbral = max(0.02, 0.25 * np.percentile(en, 90)); voz = en > umbral
    env = np.convolve(en, np.ones(5) / 5, 'same'); pk = [i for i in range(2, len(env) - 2) if env[i] > umbral and env[i] == env[i - 2:i + 3].max()]
    dur = len(x) / 16000
    return {'archivo': p.split('/')[-1], 'dur_s': round(dur, 1), 'voz_pct': round(100 * voz.mean(), 1),
            'f0_mediana_hz': round(float(np.median(v)), 1) if len(v) else None,
            'f0_p10_p90_hz': [round(float(np.percentile(v, 10)), 1), round(float(np.percentile(v, 90)), 1)] if len(v) else None,
            'silabas_aprox_por_s_de_voz': round(len(pk) / max(1e-9, voz.mean() * dur), 2),
            'aviso': 'aproximado; sirve para comparar, no es una medida clínica'}

if __name__ == '__main__':
    print(json.dumps([metricas(p) for p in sys.argv[1:]], ensure_ascii=False, indent=1))
