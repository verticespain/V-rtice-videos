# Directos live · escena 9:16 + control del presentador

Dos páginas locales sincronizadas (BroadcastChannel + localStorage, sin red):
- `escena.html`: salida 9:16 limpia (1080×1920, escala sola). Sin botones, sin clips, fondo **transparente** por defecto. Es lo que ve el público.
- `operador.html`: ventana de control (solo para el presentador): rótulo, pregunta, votos manuales por isla (8, con La Graciosa), resultados, reacción de la Rubia (6 s), pausa, fondo, reinicio confirmado en dos pasos (el botón de confirmar caduca a los 5 s).

No hay cuentas, ni lectura de TikTok, ni pagos ni dinero simulado. La página **no pide micrófono**: la voz la captura tu software de emisión.

## Servir en local
```bash
python3 -m http.server 8765   # desde la raíz del repo (el ZIP necesita la carpeta `portadas/` al lado solo si usas fondos de portada)
```

## OBS (fuente de navegador)
1. Fuente → *Navegador* → URL `http://localhost:8765/directos-live/escena.html`, ancho 1080, alto 1920.
2. Panel: *Docks → Paneles de navegador personalizados* → URL `http://localhost:8765/directos-live/operador.html`.
   **Importante:** escena y control deben compartir el mismo perfil de navegador. Un dock de OBS y una fuente de OBS lo comparten; el control abierto en Chrome **no** sincroniza con una fuente de OBS.
3. El indicador «escena: conectada» del control confirma la sincronización.
4. Micrófono: añádelo en OBS como fuente de audio.

## Limitaciones
- No hay arte de «la Rubia» en el repo: la reacción es un globo de texto con emoji.
- Las portadas de fondo son imágenes fijas de vídeos antiguos y llevan texto incrustado; para emitir limpio usa «transparente» u «oscuro».
- Probado en Chromium/Playwright, no en OBS real ni en un LIVE real.

## Pruebas
```bash
node directos-live/test/reducer.test.cjs
python3 -m http.server 8765 &  node directos-live/test/ui.test.cjs
```
