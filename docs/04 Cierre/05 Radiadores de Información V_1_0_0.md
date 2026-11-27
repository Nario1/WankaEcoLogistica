# Radiadores de Información (Information Radiators)

[← Volver al README principal](../../README.md)

- **Proyecto:** WankaEcoLogística Huancayo | **Marco Ágil Utilizado:** Scrum híbrido (sprints + línea base predictiva de costo/cronograma) | **Versión:** 1.0.0 | **Fecha de Corte:** 02/12/2026

> Solo se usan capturas reales de Jira. Pendientes de foto: Burndown nativo, Board (Kanban) y Retrospectiva (si existen en el espacio).

## 1. Burndown Chart (Trabajo Restante)

> **Pendiente captura Jira:** Informes → **Burndown** del EC Sprint 4. Guardar como `evidencias/01-burndown-sprint4.png`.

**Análisis (con burnup S4 disponible):** alcance estable de **13 puntos de historia**; el 06/11/2026 se registró avance de **0 → 5 SP** (EC-10 US-006). Meta del sprint: indicadores, reportes y recuperación del servicio.

## 2. Burnup Chart (Trabajo Completado y Cambios de Alcance)

![Burnup Chart](evidencias/02-burnup-proyecto.png)

**Historial Jira por sprint:**

| Sprint | Evidencia | Lectura rápida |
|---|---|---|
| EC Sprint 4 | ![S4](evidencias/jira-burnup-sprint4-puntos.png) | Alcance 13 SP; EC-10/12/15; +5 SP el 06/11 |
| EC Sprint 4 (actividades) | ![S4 act](evidencias/jira-burnup-sprint4-actividades.png) | 3 actividades; cierre temprano vs directriz |
| EC Sprint 3 | ![S3](evidencias/jira-burnup-sprint3.png) | Alcance ajustado 15→8 SP; completado = 8 |
| EC Sprint 2 | ![S2](evidencias/jira-burnup-sprint2.png) | Alcance 13 SP; cierre concentrado al final |
| EC Sprint 1 | ![S1](evidencias/jira-burnup-sprint1.png) | Alcance 21 SP; cierre marcado post fecha planificada |

**Análisis de crecimiento de alcance vs. trabajo aceptado:** el alcance por sprint se mantuvo controlado (ajuste visible en S3: 15→8 SP). En S1/S2 el completado se registró de forma concentrada al cierre. En S4 el burnup muestra avance incremental (5/13 SP) alineado a indicadores, reportes y recuperación.

## 3. Task Board / Tablero Kanban

> **Pendiente captura Jira:** menú → **Board** / Tablero EC. Guardar como `evidencias/03-tablero-kanban-ec.png`.

**Análisis de flujo y cuellos de botella (documentado en sprints):** el cuello histórico fue revisión/CI (E2E). Mitigación: Node 24, proxy `/api` en preview. Al cierre el trabajo de producto está en **Listo**.

## 4. Mood Chart (Estado de Ánimo del Equipo)

Escala: 1 = muy bajo · 3 = neutro · 5 = alto. Valores a partir de retrospectivas de sprint (sin captura Mood en Jira).

| Integrante / Rol | Sprint 1 | Sprint 2 | Sprint 3 | Sprint Final |
|---|:---:|:---:|:---:|:---:|
| Líder / PM (Nario) | 4 | 4 | 4 | 5 |
| Backend | 3 | 4 | 4 | 5 |
| Frontend | 4 | 3 | 4 | 5 |
| QA / Docs | 3 | 4 | 4 | 4 |
| DevOps / CI | 3 | 3 | 4 | 5 |

**Interpretación del clima laboral:** mejora hacia el cierre al estabilizarse Actions y el despliegue; los valles de Sprint 2–3 coinciden con complejidad cartográfica/PWA y fricción de CI.

## 5. Tableros de Retrospectiva

> **Pendiente captura Jira/Confluence** (si existe board de retro). Guardar como `evidencias/04-retrospectiva-sprint4.png`. Mientras tanto, síntesis de la retrospectiva documentada del Sprint 4:

- **Lo que funcionó bien:** DoD con evidencia en repo; Conventional Commits; Jira EC como fuente de verdad; corrección rápida de E2E.
- **Oportunidades de mejora:** capturar radiadores en el sprint review; no dejar el video al final; alinear Node engines antes de subir Vitest.
- **Acciones implementadas:** workflows Node 24; proxy preview; checklist de cierre; video pendiente en `docs/05`.

**Fin del documento**
