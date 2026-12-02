# Reporte Final del Proyecto (Final Project Report)

[← Volver al README principal](../../README.md)

- **Proyecto:** WankaEcoLogística Huancayo | **Fecha de Cierre:** 02/12/2026 | **Versión:** 1.0.0

## 1. Descripción General del Proyecto

WankaEcoLogística Huancayo es una aplicación web PERN (PostgreSQL/PostGIS, Express, React/Vite, Node) para logística de última milla en Huancayo. Gestiona pedidos, vehículos, conductores y rutas; optimiza entregas desde el local `-12.07201013486951, -75.20516872975998`; calcula emisiones; ofrece PWA/Mi ruta; y cierra el MVP con indicadores, reportes y recuperación de servicio. El alcance y los objetivos se alinean al [Acta de Constitución](<../01 Inicio/02. Acta de Constitución V_1_0_0.md>).

## 2. Resumen de Desempeño

### 2.1 Alcance (Predictivo y Adaptativo)

- **Objetivos y criterios de éxito:** OBJ de costo (±10 %), calidad (pruebas/CI), sostenibilidad (≥15 % ahorro de distancia en escenarios) y entrega del MVP académico operable.
- **Evidencia de cumplimiento:** épicas/historias EC en **Listo**; README con estado funcional; despliegue Vercel; E2E multi-navegador verde.
- **Variaciones, causas y su impacto:** adiciones controladas (Green IT, dashboard/caché, hardening CI); impacto positivo en evidencia de inspección sin romper la línea base de historias nucleares.

### 2.2 Calidad

- **Requisitos y criterios de aceptación:** RF/RNF de Fase 01; DoD por sprint; cobertura ≥ 80 % backend; OWASP/WCAG/Green IT documentados en Sprint 03–04.
- **Resultados de verificación y validación:** pruebas unitarias/integración; Playwright; Lighthouse/Green audit; Sonar evidenciado en Sprint 03.
- **Requisitos eximidos o variaciones:** alta disponibilidad multi-región productiva fuera de alcance académico; Redis OPEX del presupuesto no materializado (no requerido en MVP actual).

### 2.3 Cronograma

| Hito / Entrega | Enfoque | Fecha Planificada | Fecha Real | Variación / Impacto |
|---|---|---|---|---|
| Sprint 1 — Base operativa | Adaptativo | 26/09/2026 | 26/09/2026 | Cumple (EC Sprint 1 closed) |
| Sprint 2 — Optimización | Adaptativo | 08/10/2026 | 08/10/2026 | Cumple |
| Sprint 3 — Campo / PWA | Adaptativo | 03/11/2026 | 03/11/2026 | Cumple |
| Sprint 4 — Sostenibilidad | Adaptativo | 17/11/2026 | 13/11/2026 | Cumple (−4 días vs. plan; EC Sprint 4 closed) |
| Cierre documental + EVM | Predictivo | 02/12/2026 | 02/12/2026 | Cumple (`docs/04 Cierre`) |
| Video MP4 (5 min) | Predictivo | 02/12/2026 | 01/12/2026 | Cumple — enlace MP4 publicado en [`docs/05 Video proyecto/`](<../05 Video proyecto/01 Enlace y Ficha del Video V_1_0_0.md>) |

### 2.4 Costo

- **Presupuesto aprobado (y rango de tolerancia):** BAC S/ 18,656.00; tolerancia ±10 % (OBJ-03 / RES-02).
- **Costo final real del proyecto:** AC S/ 17,200.00 (referencial al corte).
- **Análisis de variaciones e impacto:** −7.8 % vs BAC (favorable); CPI 1.063; reserva no consumida.

## 3. Resumen de Riesgos, Incidentes e Impedimentos

| ID / Descripción | Tipo | Impacto Real | Respuesta Aplicada |
|---|---|---|---|
| Inestabilidad CI/E2E (Node/engines, proxy `/api`, strict mode) | Incidente | Retrasos de confianza en Actions | Fixes en workflows + Vite preview + selectores nav |
| Dependencia de capas free (Vercel/Neon/Actions) | Riesgo | Bajo en MVP académico | Monitoreo de cuotas; documentado en look-ahead |
| Acta stakeholders externos no firmada | Impedimento administrativo | Evidencia formal incompleta | Programar firma; no bloquea DoD técnico |
| Tamaño del video MP4 (>100 MB límite GitHub) | Riesgo de publicación | No permite push directo del binario MP4 | Mitigado: video publicado en Google Drive y enlazado en `docs/05 Video proyecto/` |

## 4. Evaluación del Éxito y Cierre

- **Satisfacción de los interesados (Stakeholders):** alta en demostrabilidad técnica y evidencia audiovisual (producto desplegado, trazabilidad del repo y video publicado en [`docs/05 Video proyecto/`](<../05 Video proyecto/01 Enlace y Ficha del Video V_1_0_0.md>)); pendiente formalizar con el acta firmada.
- **Satisfacción y reconocimiento del equipo:** alta al estabilizar E2E/CI y cerrar épicas; reconocimiento vía commits Conventional Commits y sprints closed en Jira.
- **Transición operativa y cierre administrativo:** transición a operación académica vía Vercel + Neon; cierre administrativo documental en `docs/04 Cierre` y evidencia audiovisual en `docs/05 Video proyecto`; único pendiente formal: firma externa del acta.

**Fin del documento**
