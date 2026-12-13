# Cómo medir solicitudes, presupuestos y cierres (sin duplicar contactos)

## Regla de oro: una persona = una fila
- Clave única: `usuario_ig` en minúsculas y sin «@». Antes de crear fila, buscar ese usuario en la columna.
- Si alguien vuelve a escribir (otra story, otro mes), **no se crea fila nueva**: se actualiza `estado` y `siguiente_paso` de la existente. Si el origen cambia, se anota solo en `necesidad`.
- Si el mismo negocio escribe desde dos cuentas, se deja una fila y se anota la otra en `necesidad`.
- `python3 -I validar_csv.py tu_archivo.csv` avisa de duplicados, bajas incoherentes y valores no válidos antes de contar.

## Qué se cuenta (cada persona se cuenta una vez por etapa)
| Métrica | Se cuenta cuando… | Cómo |
| --- | --- | --- |
| Solicitudes | hay fila con `origen_solicitud` | filas únicas, por origen (`reel`, `story_1..3`, `dm_directo`, `comentario`) |
| Presupuestos pedidos | `estado` ha llegado a `presupuesto_pedido` o posterior | filas en `presupuesto_pedido`, `presupuesto_enviado`, `cierre`, `cerrado_ganado` |
| Presupuestos enviados | `estado` ≥ `presupuesto_enviado` | idem sin `presupuesto_pedido` |
| Cierres | `estado = cerrado_ganado` | solo con confirmación de Manu |
| Bajas | `baja = si` | se excluyen de seguimientos futuros, pero siguen contando en solicitudes |

Tasas: presupuestos pedidos ÷ solicitudes; cierres ÷ presupuestos enviados. Con 10 interesados son cifras orientativas: no sacar conclusiones fuertes.

## Revisión
- Semanal, mismo día: actualizar estados, mirar `fecha_siguiente_paso` vencidas y contar.
- Cruce con Instagram/Metricool solo para comparar volumen (cuántas «WEB» recibidas vs. filas); no se guardan capturas de conversaciones.

## Datos personales (RGPD)
- Se guarda lo mínimo: usuario de Instagram, sector y necesidad. Nada de teléfonos, correos, direcciones ni datos de salud en este CSV.
- La base es que la persona escribió primero. Atender cualquier petición de baja o borrado el mismo día.
- No subir el CSV relleno a este repositorio (**es público**). Los archivos rellenos reales se guardan fuera; aquí solo van la plantilla vacía y el ejemplo ficticio.
