# Radiadores de Información (Information Radiators)

[← Volver al README principal](../../README.md)

- **Proyecto:** WankaEcoLogística Huancayo | **Marco Ágil Utilizado:** Scrum híbrido (sprints + línea base predictiva de costo/cronograma) | **Versión:** 1.0.0 | **Fecha de Corte:** 02/12/2026

> Fuente: Jira Cloud, sitio `continental-team-v306vobi.atlassian.net`, proyecto **EC**, board **EC board** (id 3). Capturas del 27/11/2026. Confluence del sitio no tiene páginas de retrospectiva.

## 1. Burndown Chart (Trabajo Restante)

![Burndown Chart](evidencias/01-burndown-sprint4.png)

Informe nativo de Jira: **Gráfica de trabajo pendiente en el sprint**, EC Sprint 4, puntos de historia. La línea roja (trabajo restante) cae de 13 a 0 alrededor del **7/11/2026**, por delante de la línea gris (tasa ideal), que llega a 0 el 17/11.

**EC Sprint 4** (id 8), meta: *Cerrar el MVP con indicadores de sostenibilidad, exportación de reportes y recuperación del servicio.*

| Campo | Valor real |
|---|---|
| Inicio | 03/11/2026 |
| Fin planificado | 17/11/2026 |
| Cierre real | 13/11/2026 |
| Issues del sprint | 3 |
| Listo | 3 (100 %) |
| Por hacer / En curso | 0 |

| Clave | Historia | Estado | Responsable |
|---|---|---|---|
| EC-10 | US-006 Consultar indicadores | Listo | Jhon Sidani Espinoza Mendoza |
| EC-12 | US-008 Exportar reporte | Listo | Jhon Sidani Espinoza Mendoza |
| EC-15 | EN-003 Recuperación de servicio | Listo | Nario German Reyes Rios |

**Análisis de velocidad y tasa de finalización:** el sprint se cerró 4 días antes del fin planificado, con las 3 historias en **Listo**. El burnup de puntos (13 SP de alcance; +5 SP el 06/11 con EC-10) es el radiador que Jira sí generó para este board.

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

![Lista de actividades en Listo](evidencias/03-tablero-kanban-ec.png)

El tablero activo de Jira queda vacío porque no hay un sprint abierto: los cuatro sprints están cerrados y el backlog tiene 0 actividades. La vista real del flujo al corte es el filtro **Estado = Listo** (50 de 105 en la primera página; el total del informe es 105).

Conteo del proyecto **EC** al 27/11/2026:

| Columna | Issues |
|---|---:|
| Por hacer | 0 |
| En curso | 0 |
| Listo | 105 |

No queda trabajo fuera de **Listo** (`status != Listo` devuelve 0). Las 4 épicas (EC-1 a EC-4), las historias US-001 a US-008 y EN-001 a EN-007, y las subtareas hasta EC-100 están en **Listo**.

**Análisis de flujo y cuellos de botella:** al corte no hay cola en Por hacer ni en En curso. El cuello histórico, documentado en los sprints, fue la revisión/CI (E2E). Se mitigó con Node 24 y el proxy `/api` en preview. El tablero actual no muestra ese cuello: el flujo ya llegó a **Listo**.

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

Confluence del sitio no tiene páginas tituladas o que mencionen retrospectiva. La retrospectiva del Sprint 4 está en el repositorio: [02 Retrospectiva del Sprint](<../03 Implementación/Sprint 04/02 Retrospectiva del Sprint V_1_0_0.md>), fecha 20/11/2026.

Síntesis:

- **Lo que funcionó bien:** DoD con evidencia en repo; Conventional Commits; Jira EC como fuente de verdad; corrección rápida de E2E.
- **Oportunidades de mejora:** capturar radiadores en el sprint review; no dejar el video al final; alinear Node engines antes de subir Vitest.
- **Acciones implementadas:** workflows Node 24; proxy preview; checklist de cierre completado; evidencia audiovisual MP4 publicada en [`docs/05 Video proyecto/`](<../05 Video proyecto/01 Enlace y Ficha del Video V_1_0_0.md>).

**Fin del documento**
