# Directos con IA · previsualización local (DEMO)

Probador de tres formatos de directo con controles manuales **simulados**. No emite, no publica, no toca TikTok ni cuentas ni pagos. No hay peticiones de red externas.

**Demo grabada ≠ emisión real**: la página lleva siempre el banner rojo «DEMO GRABADA», el sello «NO EN DIRECTO» y el indicador «EMISIÓN REAL: NO».

## Probar
```bash
python3 -m http.server 8765   # desde la raíz del repo
```
Abrir `http://localhost:8765/directos-demo/index.html`.

## Formatos
1. **Finca de Cho**: comida, agua, fuego, loro y tiempo (despejado/calima/viento).
2. **Carrera de cabras por islas**: 7 cabras (una por isla), ánimo manual, viento, calima. (Interpretación: carrera simultánea; ajustable.)
3. **Consultorio del porche**: cola de preguntas de ejemplo inventadas, atender, responder con guion de demo, descartar. No es consejo médico.

## Material y voz
- Clips de referencia auténticos del repo (sin copiarlos): `videos/2026-12-06_cho-marcial-papas-mojo.mp4`, `videos/2026-12-08_cho-marcial-viento.mp4`, `videos/2026-12-07_cho-marcial-calima.mp4` (1080×1920, H.264+AAC, como el resto del repo).
- **Voz**: no hay audio original autorizado para estas tomas, así que no se usa voz de Cho ni se clona ni se usa otro locutor. Cada toma queda con subtítulos de demo (`pistas/*.vtt`, generados de `pistas/tomas.json`).
- Para incorporar las tres tomas: grabarlas, poner la ruta en `audio` y `audio_autorizado: true` en `pistas/tomas.json`. La página permite previsualizar un audio local tras marcar que es original y autorizado.
- Esta carpeta no está en `calendario.md` ni en `videos/`: nada aquí es publicable.

## Pruebas
```bash
node directos-demo/test/logic.test.cjs
python3 -m http.server 8765 &   # y luego:
node directos-demo/test/ui.test.cjs
node directos-demo/tools/export_vtt.mjs   # regenera los .vtt
```
