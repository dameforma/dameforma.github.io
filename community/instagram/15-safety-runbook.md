# Runbook de seguridad · Fase 1 (2026-12-23)

Acompaña a `14-growth-plan.md` (política v4 FINAL). Objetivo: **que ninguno de los
miedos se cumpla sin enterarnos**. Fase 1 = solo likes + respuestas a comentarios
enviadas por humano. Nada de comentarios salientes automáticos.

## Registro de riesgos: prevención + verificación

| # | Miedo | Prevención | Verificación (semanal) | Alarma |
|---|---|---|---|---|
| 1 | Cuenta limitada / ban | Topes, horarios humanos, parar ante señales, sin cuentas de respaldo | Alcance 7 d vs. mediana 28 d; banners de restricción; captura en cada checkpoint | Caída ≥20 % → no subir topes; ≥50 % → pausa 7 d |
| 2 | Comentario desafortunado | Silencio ante lo no positivo, variantes redactadas al momento, revisión humana antes de enviar | Lectura semanal de TODOS los comentarios/respuestas enviados (log verbatim) | Cualquier comentario dudoso → borrar si es posible + nota en escalaciones |
| 3 | Acción a medias / duplicada | Una acción por cuenta y semana; verificar estado del botón; parar ante estado desconocido | Contador del perfil antes/después de cada sesión; sin duplicados | Cualquier duplicado → eliminar y reportar |
| 4 | Datos personales en logs | Sin teléfonos/emails/direcciones; minimizar | Auditoría mensual del log; purga >90 días | Dato sensible encontrado → borrar fila y anotarlo |
| 5 | Automatizar comentarios "porque podemos" | Comentarios y respuestas los envía humano (salvo API oficial) | Columna "quién" del registro: 100 % humano en comentarios | Un comentario enviado por agente → parar la automation de engagement |
| 6 | Métricas huecas | Medir embudo y conversaciones cualificadas, no likes | Revisión semanal de las 5 métricas con línea base | 2 semanas sin conversaciones → cambiar ángulo o canal |
| 7 | Reputación de Martín (LinkedIn) | Tono sobrio, sin emoji, 1 comentario LinkedIn/semana, revisión humana | Revisión semanal de los posts publicados en LinkedIn | Cualquier comentario en LinkedIn → revisarlo antes de enviar |
| 8 | Huella de bot por patrón de mensaje | Consistencia en valores/hechos, no en sintaxis: variar apertura, estructura, longitud, cierre/CTA, emoji y hashtags; chequeo de similitud contra los últimos ~5 textos antes de enviar/publicar | Semanal: releer los últimos 10 textos salientes y comparar aperturas/cierres/longitudes/emoji/hashtags | Misma apertura o cierre repetido ≥3 veces, o dos textos intercambiables seguidos → reescribir el nuevo y bajar cadencia de interacciones hasta normalizar |

## Kill switch (cómo se para TODO)
1. `automation.pause` de: `aut_2a34b6750001uZOk0f5EnWAZc0` (publisher IG+LI) y
   `aut_29d0a1f3a001hSJWos7HpEiHn6` (engagement).
2. No publicar ni interactuar hasta revisión humana.
3. Registrar el motivo en `08-trends-log.md` (verbatim de la plataforma si hay aviso).

## Rituales
**Diario (5 min):** anotar seguidores/alcance; revisar notificaciones; si hay cualquier
banner o checkpoint → kill switch parcial (parar interacciones 24–48 h).
**Semanal (15 min, lunes):** las 5 métricas vs. línea base; releer los comentarios
enviados; comprobar duplicados; decidir subir/mantener/bajar topes (regla de evidencia).
**Mensual (30 min):** purga de logs >90 días; auditoría de quién envió qué; revisar
topes y conversiones; actualizar la política si algo cambió.

## Checklist Fase 1 (operativa)
- [ ] Línea base anotada (visitas, seguidores, guardados, conversaciones, clics).
- [ ] Topes de la semana 1 fijados: 5 likes/día, 1 comentario/día.
- [ ] Engagement automation en pause o con topes confirmados.
- [ ] Log diario activo en `08-trends-log.md`.
- [ ] Revisión semanal agendada (lunes, junto al weekly prep).
- [ ] Criterios de subida de topes escritos y aceptados.
