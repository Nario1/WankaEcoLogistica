# Reporte Final de Lecciones Aprendidas (Final Lessons Learned Report)

[← Volver al README principal](../../README.md)

- **Proyecto:** WankaEcoLogística Huancayo | **Fecha de Reunión de Cierre:** 02/12/2026 | **Versión:** 1.0.0

## 1. Matriz Consolidada de Aprendizajes

| Categoría de Gestión | Prácticas Efectivas (Qué mantener) | Oportunidades de Mejora (Qué evitar/ajustar) | Recomendación para Futuros Equipos |
|---|---|---|---|
| **Desempeño del Equipo** | DoD con evidencia en repo; Conventional Commits; roles claros en sprints | Evitar dejar multimedia para el último hito | Definir “Definition of Done documental” desde Sprint 1 |
| **Evolución y Control del Alcance** | Backlog Jira EC como fuente de verdad; adiciones Green IT/PWA justificadas | No mezclar re-baseline sin versionar docs previos | Cada cambio de alcance → issue + nota en presupuesto/riesgos |
| **Desempeño e Integración del Cronograma Híbrido** | Sprints closed con fechas reales; hitos predictivos de cierre | Separar explícitamente hitos técnicos vs. administrativos | Dos burndowns: producto y cierre administrativo |
| **Gestión del Presupuesto y Costos** | Presupuesto en PEN con CAPEX/OPEX/reserva; EVM al cierre | Validar tarifas reales temprano; no confundir BAC referencial con caja | Actualizar AC por sprint aunque sea estimación académica |
| **Técnicas de Estimación** | Horas por rol en presupuesto; velocity observada por sprint | Subestimar fricción de CI/tooling | Incluir buffer de “platform engineering” en cada sprint |
| **Procesos de Aseguramiento de Calidad** | Tests + Playwright + Sonar/OWASP/WCAG/Green IT | Alinear `engines` de Node antes de subir Vitest/Vite | Gate de Actions como criterio de Review |
| **Involucramiento de Interesados** | Demos por sprint; README como radio de estado | Capturar firmas y feedback cuantitativo | Mini-encuesta SUS + acta corta cada review |
| **Gestión de Riesgos, Incidentes e Impedimentos** | Registro de riesgos + impedimentos por sprint | Escalar antes cuotas free y secretos de deploy | Revisar riesgos en cada planning con dueño nombrado |

## 2. Conclusiones de la Retrospectiva de Cierre

El proyecto demuestra que un MVP académico puede alcanzar trazabilidad completa (Jira ↔ commits ↔ Actions ↔ despliegue) cuando el DoD exige evidencia reproducible. El mayor aprendizaje de cierre es **no diferir los entregables de rúbrica no técnicos** (video, capturas de radiadores, actas): el producto puede estar verde y aun así quedar ámbar en evaluación final. Se recomienda a futuros equipos cerrar multimedia una semana antes del corte y tratar CI como ciudadano de primera clase desde el Sprint 1.

**Fin del documento**
