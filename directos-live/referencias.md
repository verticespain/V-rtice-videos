# Referencias de dirección artística (rutas verificadas)

Fuente única: los episodios ya en el repo. Fotogramas inspeccionados al inicio, mitad y final de cada uno.

| Episodio | Ruta | Qué aporta |
| --- | --- | --- |
| 5 dic · Oasis Wildlife | `videos/2026-12-05_cho-marcial-oasis-wildlife.mp4` · `portadas/2026-12-05_…jpg` | Cho de cerca, sombrero negro, loro, rótulo verde «LORO» |
| 6 dic · Papas con mojo | `videos/2026-12-06_cho-marcial-papas-mojo.mp4` | Casa blanca con puerta verde, muro de piedra, olla, mojo, Rubia |
| 7 dic · Calima (sin voz habitual) | `videos/2026-12-07_cho-marcial-calima.mp4` | Luz anaranjada de calima |
| 7 dic · Calima (voz habitual) | `videos/2026-12-07_cho-marcial-calima-voz.mp4` | Referencia de voz |
| 8 dic · Viento (sin voz habitual) | `videos/2026-12-08_cho-marcial-viento.mp4` | Playa, rocas, luz fría |
| 8 dic · Viento (voz habitual) | `videos/2026-12-08_cho-marcial-viento-voz.mp4` | Referencia de voz; rótulo «RUBIA ¡agárrala!» |

## Personajes (tal como aparecen)
- **Cho**: figura de plastilina/arcilla 3D, bigote y barba blancos, nariz rosada, sombrero de ala (negro; azulado en la playa), chaleco negro con botones, camisa blanca, **faja roja**, pantalón negro.
- **Rubia**: la **cabra** dorada con cuernos (no una persona). Rótulo propio «RUBIA».

## Paleta y rótulos medidos en los fotogramas
Amarillo de rótulo `#fee503` (mediana de píxeles) · faja `#9e1103` · verde de puerta `#34824f` · azul de rótulo cursivo `#64b4d5`. Texto base blanco grueso con contorno negro; palabra clave en amarillo mayúsculas. La escena (`escena.css`) usa estos valores.

## Corralejo y La Oliva — no cotejado
**Ningún archivo, commit ni nombre del repo menciona Corralejo ni La Oliva.** Por el contexto visual, las dunas naranjas del fondo y la casa blanca con puerta verde podrían corresponder, pero es una suposición mía, no un dato. Si Manu tiene fotos o los episodios fuente de esas localizaciones, no están en el repo.

## Lo que NO pude cotejar
- **Cencerro**: no lo vi en los fotogramas de la cabra que miré (3 por episodio + 2 recortes). No puedo afirmar que exista ni dónde va.
- **Episodios anteriores a diciembre** (series de noviembre, «Tips de negocio», etc.): no son de Cho; no los usé como referencia.
- **Audio**: medí tono, ritmo y volumen, pero **no escuché ni transcribí** nada. Los dos «voz» tienen tono mediano ~200–254 Hz y los otros ~110–120 Hz, pero no puedo asegurar qué pista es la «voz habitual» sin escucharla. La medición es una autocorrelación sencilla, aproximada.
- Un episodio con «voz habitual» solo existe para 7 y 8 dic; para 5 y 6 dic no hay versión con ella.
- **Material aislado**: no hay Cho ni Rubia sueltos (sin fondo) en el repo; solo dentro de los vídeos. No los recorté ni los reanimé.

## Voz en el directo
La voz la pone una **persona en tiempo real**. La escena no reproduce ninguna locución, ni en bucle ni una vez, y no sintetiza voz. `tools/comparar_voz.sh` mide tono y ritmo de una toma humana frente a las referencias y guarda el resultado en `directos-live/privado/` (no se sube a git). Que la voz de referencia esté autorizada para ese uso es algo que debe confirmar Manu: el repo solo indica que se generó con ElevenLabs.
