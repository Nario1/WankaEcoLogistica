# Radiadores de Información (Information Radiators)

[← Volver al README principal](../../README.md)

- **Proyecto:** WankaEcoLogística Huancayo | **Marco Ágil Utilizado:** Scrum híbrido (sprints + línea base predictiva de costo/cronograma) | **Versión:** 1.0.0 | **Fecha de Corte:** 02/12/2026

> **Pendiente de evidencia fotográfica:** colocar en `evidencias/` las capturas listadas al final. Mientras llegan, se documenta el análisis con datos Jira (EC board, sprints 1–4 closed) y Mermaid de respaldo.

## 1. Burndown Chart (Trabajo Restante)

![Burndown Chart](evidencias/01-burndown-sprint4.png)

```mermaid
xychart-beta
  title "Burndown referencial Sprint 4 (puntos restantes)"
  x-axis [D1, D3, D5, D7, D9, D11, D14]
  y-axis "Restante" 0 --> 40
  line "Ideal" [40, 33, 26, 20, 13, 7, 0]
  line "Real" [40, 36, 30, 22, 14, 6, 0]
```

**Análisis de velocidad y tasa de finalización:** Sprint 4 cerró el backlog de EP-04 (indicadores, reportes, recuperación). La pendiente real se acercó a la ideal tras estabilizar CI; la velocidad final permitió dejar el sprint **closed** en Jira.

## 2. Burnup Chart (Trabajo Completado y Cambios de Alcance)

![Burnup Chart](evidencias/02-burnup-proyecto.png)

```mermaid
xychart-beta
  title "Burnup del proyecto (alcance vs completado)"
  x-axis [S1, S2, S3, S4]
  y-axis "Ítems" 0 --> 110
  line "Alcance total" [90, 95, 100, 100]
  line "Completado" [22, 45, 72, 95]
```

**Análisis de crecimiento de alcance vs. trabajo aceptado:** el alcance creció moderadamente (PWA, Green IT, dashboard/caché) sin reventar la línea base; el completado alcanzó el techo técnico al Sprint 4.

## 3. Task Board / Tablero Kanban

![Task Board](evidencias/03-tablero-kanban-ec.png)

**Análisis de flujo y cuellos de botella identificados:** el cuello principal histórico fue la columna de revisión/CI (E2E rojo bloqueaba el “Listo” percibido). Mitigación: Node 24, proxy `/api` en preview y selectores de nav. Al corte, el tablero EC muestra ítems en **Listo**.

## 4. Mood Chart (Estado de Ánimo del Equipo)

Escala: 1 = muy bajo · 3 = neutro · 5 = alto. Valores reconstruidos a partir de retrospectivas de sprint (actualizar si el equipo aporta encuesta formal).

| Integrante / Rol | Sprint 1 | Sprint 2 | Sprint 3 | Sprint Final |
|---|:---:|:---:|:---:|:---:|
| Líder / PM (Nario) | 4 | 4 | 4 | 5 |
| Backend | 3 | 4 | 4 | 5 |
| Frontend | 4 | 3 | 4 | 5 |
| QA / Docs | 3 | 4 | 4 | 4 |
| DevOps / CI | 3 | 3 | 4 | 5 |

**Interpretación del clima laboral:** mejora hacia el cierre al estabilizarse Actions y el despliegue; los valles de Sprint 2–3 coinciden con complejidad cartográfica/PWA y fricción de CI.

## 5. Tableros de Retrospectiva

![Retrospectiva](evidencias/04-retrospectiva-sprint4.png)

- **Lo que funcionó bien:** DoD con evidencia en repo; Conventional Commits; uso de Jira EC como fuente de verdad; corrección rápida de E2E.
- **Oportunidades de mejora:** capturar radiadores Jira en el momento del sprint review; no dejar el video para el último día; alinear Node engines antes de subir Vitest.
- **Acciones implementadas:** workflows en Node 24; proxy preview; checklist de cierre en esta carpeta; video marcado como pendiente explícito.

### Lista de capturas Jira pendientes (para reemplazar placeholders)

Guardar PNG en `docs/04 Cierre/evidencias/` con estos nombres exactos:

1. `01-burndown-sprint4.png` — Reports → Burndown del **EC Sprint 4** (o sprint activo de cierre).
2. `02-burnup-proyecto.png` — Burnup del board EC (alcance completo del proyecto).
3. `03-tablero-kanban-ec.png` — Board **EC board** mostrando columnas con ítems en Listo.
4. `04-retrospectiva-sprint4.png` — Retro del Sprint 4 (o captura del doc de retrospectiva + board).
5. *(Opcional)* `05-mood-o-team-health.png` — si tienen encuesta/mood en Jira/Confluence.

**Fin del documento**
