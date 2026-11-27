# Reporte de Estado del Proyecto (Status Report)

[← Volver al README principal](../../README.md)

| Campo | Valor |
|---|---|
| **Proyecto** | WankaEcoLogística Huancayo |
| **Fecha de Corte** | 02/12/2026 |
| **Versión** | 1.0.0 |
| **Periodo reportado** | 04/11/2026 – 02/12/2026 (cierre Sprint 4 + estabilización CI/CD) |
| **Líder del Proyecto** | Nario German Reyes Rios |

## 1. Información de Alcance

- **Logros completados:** cierre técnico del MVP (épicas EC Listo): pedidos, flota, conductores, optimización de rutas, PWA/Mi ruta, indicadores CO₂, reportes CSV/PDF y recuperación de servicio; despliegue en Vercel (`https://wanka-ecologistica.vercel.app`); pipelines CI, Tests (unitarios + Playwright E2E Chromium/Firefox/WebKit) y Green IT en verde sobre `main`; paquete documental Sprint 04 e Inspección 5.
- **Cambios al alcance (adiciones, eliminaciones o modificaciones):** se incorporó dashboard operativo con caché API (60 s), iconos PWA PNG y proxy `/api` en `vite preview` para E2E; no se eliminaron historias del backlog EC; el video de cierre (elevator pitch + demo) permanece pendiente administrativo.
- **Información de calidad (defectos o incidentes detectados):** fallos transitorios en GitHub Actions (Node 20 incompatible con Vitest 5; login E2E sin proxy `/api`; strict mode por botones duplicados Pedidos/Rutas) corregidos en commits `355be45`, `6508d7f` y `46a0ee9`; cobertura backend ≥ 80 % y suite E2E estable tras el fix.

## 2. Información de Cronograma

- **Actividades/Hitos planificados pero no completados:** acta firmada de stakeholders externos; video MP4 de ~5 min en `docs/05 Video proyecto`; secret opcional `DEPLOY_HOOK_URL` para hook adicional (el despliegue Vercel ya opera por integración Git).
- **Causa raíz de las desviaciones:** prioridad al DoD técnico (código, pruebas y Actions) sobre cierres administrativos; grabación audiovisual pospuesta explícitamente al cierre formal.
- **Impacto en próximos hitos o en la ruta crítica:** no bloquea la sustentación técnica del producto; sí condiciona el criterio rúbrica de evidencia audiovisual hasta que se archive el MP4.
- **Acciones correctivas o preventivas planificadas:** checklist de cierre (video + capturas Jira de radiadores) antes del 02/12/2026; guion de demo ya alineado a flujos E2E; no abrir nuevos ítems de alcance hasta archivar pendientes.

## 3. Información de Costos

Valores referenciales según [Presupuesto del proyecto](<../02 Planificación/04 Presupuesto del proyecto V_1_0_0.md>) (BAC = S/ 18,656.00).

- **Fondos ejecutados en este periodo:** S/ 4,400.00 (esfuerzo Sprint 4 + estabilización CI/CD/E2E/documentación de cierre; OPEX bajo por Neon/Vercel/GitHub gratuitos).
- **Causa raíz de la variación (mano de obra, materiales o estimaciones):** menor consumo OPEX que el plan (capas free); horas adicionales de estabilización CI/E2E compensadas por productividad en CAPEX ya provisionado.
- **Impacto en el presupuesto general o reserva de contingencia:** AC acumulado S/ 17,200.00 (~92.2 % del BAC); reserva de S/ 1,696.00 sin consumo formal; variación de costo favorable (CV acumulado positivo).
- **Acciones correctivas o preventivas planificadas:** registrar cualquier uso futuro de contingencia; reestimar OPEX solo si se abandona la capa free en producción sostenida.

## 4. Proyección (Look Ahead)

- **Logros/Entregables planificados para el próximo periodo:** publicar video en `docs/05 Video proyecto`; completar capturas de radiadores Jira en `docs/04 Cierre/evidencias/`; acta breve de aceptación con stakeholders; sustentación oral (20 min).
- **Costos planificados para el próximo periodo:** S/ 350.00 referenciales (edición de video, reunión de cierre y ajustes documentales menores); sin nuevas contrataciones.

## 5. Riesgos, Incidentes y Comentarios

- **Nuevos riesgos identificados:** dependencia de cuotas free (Vercel/Neon/Actions) ante tráfico académico pico; tamaño del MP4 en Git (mitigar con LFS o enlace + archivo local en la carpeta consignada).
- **Nuevos incidentes (Issues) surgidos:** inestabilidad puntual de Tests E2E (resuelta); warnings de `POSTGRES_HOST_AUTH_METHOD=trust` solo en contenedor CI (aceptable para laboratorio).
- **Comentarios relevantes:** el producto está operable y trazable en `main`; el cierre documental de gestión (esta carpeta) y el video son los únicos gaps explícitos frente a la rúbrica de evaluación final.

**Fin del documento**
