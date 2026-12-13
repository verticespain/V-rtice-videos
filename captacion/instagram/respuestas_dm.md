# Respuestas concretas por mensaje directo

Regla de Manu: **respuesta informativa, sin precio**, en todas las consultas entrantes.
Solo se responde a quien escribe primero. No se contacta en frío. Sustituir `[nombre]` por lo que la persona haya dado; no pedir datos que no hagan falta.

## 1) Pide información («WEB», «¿qué hacéis?»)
> ¡Hola! Gracias por escribirnos 👋 Hacemos webs sencillas y claras para negocios de Canarias: quién eres, dónde estás, qué ofreces y cómo contactarte. Para orientarte mejor, cuéntanos en un mensaje: 1) a qué se dedica tu negocio, 2) si ya tienes web o dominio, 3) qué te gustaría que hiciera tu web (p. ej. que te encuentren, reservas, mostrar carta o catálogo). Con eso te contamos cómo lo plantearíamos. Si en algún momento prefieres no seguir hablando, dínoslo y lo dejamos ahí.

*Registro:* estado `info_enviada`; siguiente paso: «esperar respuesta» (+2 días).

## 2) Pide presupuesto
> ¡Gracias por el interés! Preparamos cada propuesta según el negocio, así que antes de hablar de cifras necesitamos conocerlo un poco: sector, qué necesitas que haga la web, si hay dominio/logo/fotos y para cuándo la querrías. Con eso te enviamos una propuesta concreta por aquí. Por mensaje no damos precios sueltos para no darte una cifra que luego no encaje.

*Registro:* estado `presupuesto_pedido`; siguiente paso: «enviar preguntas de alcance» → al responder y enviarse la propuesta, `presupuesto_enviado`. La propuesta la prepara y envía Manu; ningún precio sale de esta plantilla.

> **Solo para quien ya ha decidido avanzar.** No enviar la ficha en las respuestas 1 y 2 ni en piezas públicas. Si dudan, seguir con la información por mensaje. No se envía hasta que Manu confirme las condiciones.

## 3) Prefiere cerrar («vale, lo quiero», «¿cómo seguimos?»)
> ¡Genial, gracias por la confianza! Antes de nada, Manu confirmará contigo por mensaje las condiciones de lo acordado para que todo quede claro. Después te pasamos un cuestionario corto para recoger lo que necesitamos de tu negocio Aquí tienes la ficha para rellenar: https://docs.google.com/forms/d/e/1FAIpQLSeLsU3gvQaqE5L7-Zm3X3hvCKia4saTLkHawdfgd6g5C2CEbg/viewform. Cualquier duda, aquí estamos.

*Registro:* estado `cierre`; siguiente paso: «confirmar condiciones por DM» → `cerrado_ganado` solo cuando Manu lo confirme.

## Baja y «no gracias» (en cualquier momento)
> Entendido, sin problema. No te escribiremos más. ¡Mucho ánimo con tu negocio!

*Registro:* `baja=si`, `estado=baja`, `fecha_baja`; vaciar necesidad y notas. No volver a contactar.
