#!/usr/bin/env python3
"""Valida un CSV de seguimiento: columnas, valores permitidos, duplicados y coherencia de baja.
Uso: python3 validar_csv.py archivo.csv  (sale con 1 si hay errores)"""
import csv, sys
COLS = "id,fecha_alta,usuario_ig,origen_solicitud,sector,necesidad,estado,siguiente_paso,fecha_siguiente_paso,baja,fecha_baja".split(",")
ORIGEN = {"reel", "story_1", "story_2", "story_3", "dm_directo", "comentario", "otro"}
ESTADO = {"nuevo", "info_enviada", "presupuesto_pedido", "presupuesto_enviado", "cierre", "cerrado_ganado", "cerrado_perdido", "baja"}
def main(p):
    errs, seen = [], {}
    with open(p, newline="", encoding="utf-8") as f:
        r = csv.DictReader(f)
        if r.fieldnames != COLS: return [f"cabecera distinta: {r.fieldnames}"], 0
        rows = list(r)
    if len(rows) != 10: errs.append(f"se esperaban 10 filas, hay {len(rows)}")
    for n, w in enumerate(rows, 2):
        if w["id"] in seen: errs.append(f"l{n}: id repetido {w['id']}")
        seen[w["id"]] = 1
        if w["baja"] not in ("si", "no"): errs.append(f"l{n}: baja debe ser si/no")
        if w["baja"] == "si" and (w["estado"] != "baja" or not w["fecha_baja"]): errs.append(f"l{n}: baja=si exige estado=baja y fecha_baja")
        if w["estado"] == "baja" and w["baja"] != "si": errs.append(f"l{n}: estado=baja exige baja=si")
        if w["usuario_ig"]:  # fila rellenada: comprobar vocabulario
            if w["origen_solicitud"] not in ORIGEN: errs.append(f"l{n}: origen no valido")
            if w["estado"] not in ESTADO: errs.append(f"l{n}: estado no valido")
    users = {}
    for n, w in enumerate(rows, 2):
        u = w["usuario_ig"].strip().lower().lstrip("@")
        if u:
            if u in users: errs.append(f"l{n}: contacto duplicado ({w['usuario_ig']}) ya en l{users[u]}")
            users[u] = n
    return errs, len(rows)
if __name__ == "__main__":
    e, n = main(sys.argv[1])
    print(("ERRORES:\n  " + "\n  ".join(e)) if e else f"OK ({n} filas)")
    sys.exit(1 if e else 0)
