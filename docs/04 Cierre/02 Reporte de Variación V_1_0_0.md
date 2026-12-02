# Reporte de Variación (Variance Report)

[← Volver al README principal](../../README.md)

- **Proyecto:** WankaEcoLogística Huancayo | **Periodo Reportado:** 04/11/2026 – 02/12/2026 | **Fecha de Corte:** 02/12/2026 | **Versión:** 1.0.0

## 1. Variación de Cronograma

| Métrica / Aspecto | Detalle |
|---|---|
| **Resultados Planificados** | Cerrar Sprint 4 (US-006, US-008, EN-003) al 17/11/2026; dejar CI/CD y E2E verdes; iniciar paquete de cierre documental hacia el 02/12/2026. |
| **Resultados Reales** | Sprint 4 **closed** en Jira (EC Sprint 4); CI/Tests/Playwright verdes en `main` (p. ej. `46a0ee9`); carpeta `docs/04 Cierre` entregada en la fecha de corte; video MP4 publicado vía Google Drive en [`docs/05 Video proyecto/`](<../05 Video proyecto/01 Enlace y Ficha del Video V_1_0_0.md>). |
| **Variación Obtenida** | Alcance técnico y evidencia audiovisual entregados al corte; residual administrativo menor solo en firma formal del acta externa. SV acumulado = S/ -373.00 (SPI 0.980) por ese cierre administrativo. |
| **Causa Raíz** | Se priorizó corregir fallos de Actions/E2E, desplegar en producción y publicar el video antes de gestionar firmas presenciales externas. |
| **Respuesta Planificada** | Congelar alcance; gestionar firma breve del acta de aceptación externa; no reabrir épicas en **Listo**. |

## 2. Variación de Costo

| Métrica / Aspecto | Detalle |
|---|---|
| **Resultados Planificados** | Ejecutar el periodo con PV de S/ 4,664.00 (cierre del 25 % restante del BAC S/ 18,656.00). |
| **Resultados Reales** | AC del periodo S/ 4,400.00; AC acumulado S/ 17,200.00 (92.2 % del BAC). OPEX real inferior al plan por capas gratuitas. |
| **Variación Obtenida** | CV periodo ≈ S/ +451; CV acumulado ≈ S/ +1,083 (bajo presupuesto). |
| **Causa Raíz** | Herramientas sin costo directo (Jira/GitHub/Vercel/Neon free); tarifas CAPEX referenciales no desembolsadas como nómina comercial. |
| **Respuesta Planificada** | Mantener seguimiento trimestral de cuotas free; documentar cualquier upgrade de infraestructura antes de usarlo. |

## 3. Variación de Calidad

| Métrica / Aspecto | Detalle |
|---|---|
| **Resultados Planificados (Métricas/Criterios)** | Cobertura backend ≥ 80 %; E2E multi-navegador; CI lint/build; SUS ≥ 68; Lighthouse Green IT en workflow. |
| **Resultados Reales (Defectos/Pruebas)** | Cobertura backend ~87.9 % en corridas locales documentadas; Tests Actions verdes (unitarios + Playwright 3 browsers); Green IT workflow exitoso; SUS documentado en Sprint 04. |
| **Variación Obtenida** | Cumple o supera umbrales técnicos; deuda menor de UX (copy en formularios densos) y acta externa no firmada. |
| **Causa Raíz** | Defectos de CI fueron de entorno (Node/engines, proxy preview, selectores strict), no de reglas de negocio. |
| **Respuesta Planificada** | Mantener Node 24 en workflows; conservar proxy `/api` en preview; backlog post-MVP para pulido UX. |

**Fin del documento**
