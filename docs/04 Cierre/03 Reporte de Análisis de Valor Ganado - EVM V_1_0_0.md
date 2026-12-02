# Reporte de Análisis de Valor Ganado - EVM (Earned Value Analysis Report)

[← Volver al README principal](../../README.md)

- **Proyecto:** WankaEcoLogística Huancayo | **Presupuesto hasta la Conclusión (BAC):** S/ 18,656.00 | **Estado General:** En cierre final (producto operable y video publicado; acta externa pendiente) | **Versión:** 1.0.0
- **Fecha de Corte:** 02/12/2026
- **Línea base de costo:** [Presupuesto del proyecto V_1_0_0](<../02 Planificación/04 Presupuesto del proyecto V_1_0_0.md>)
- **Periodo actual:** 04/11/2026 – 02/12/2026 | **Periodo anterior (acumulado):** hasta 03/11/2026 (cierre Sprint 3)

### Supuestos de medición

| Concepto | Criterio |
|---|---|
| BAC | Presupuesto total referencial S/ 18,656.00 (CAPEX+OPEX+reserva) |
| PV | Distribución por sprints: ~25 % por cada uno de los 4 sprints (línea base lineal académica) |
| EV | % de alcance aceptado (DoD + Jira Listo + video publicado); 98 % al corte por acta de aceptación externa pendiente |
| AC | Esfuerzo valorado a tarifas del presupuesto + OPEX real bajo (capas free) |

## 1. Métricas de Desempeño EVM

Montos en soles (S/).

| Métrica / Indicador | Periodo Actual | Acumulado Periodo Actual | Acumulado Periodo Anterior |
|---|---:|---:|---:|
| **Valor Planificado (PV)** | 4,664.00 | 18,656.00 | 13,992.00 |
| **Valor Ganado (EV)** | 4,851.00 | 18,283.00 | 13,432.00 |
| **Costo Real (AC)** | 4,400.00 | 17,200.00 | 12,800.00 |
| **Variación del Cronograma (SV = EV − PV)** | 187.00 | -373.00 | -560.00 |
| **Variación del Costo (CV = EV − AC)** | 451.00 | 1,083.00 | 632.00 |
| **Índice de Desempeño del Cronograma (SPI = EV / PV)** | 1.040 | 0.980 | 0.960 |
| **Índice de Desempeño del Costo (CPI = EV / AC)** | 1.103 | 1.063 | 1.049 |

Verificación rápida acumulada actual: `SV = 18283 − 18656 = −373`; `CV = 18283 − 17200 = 1083`; `SPI = 18283 / 18656 ≈ 0.980`; `CPI = 18283 / 17200 ≈ 1.063`.

## 2. Porcentajes de Avance Acumulado (Respecto al BAC)

- **Porcentaje Planificado (PV / BAC):** 100.0 %
- **Porcentaje Ganado (EV / BAC):** 98.0 %
- **Porcentaje Gastado (AC / BAC):** 92.2 %

## 3. Análisis de Desviaciones

- **Causa raíz de la variación del cronograma:** residual administrativo (acta externa pendiente de firma); el producto, la calidad y el video de cierre ya están entregados.
- **Impacto en el cronograma:** SPI 0.980 (ligeramente detrás solo por el cierre administrativo externo); no afecta la demo funcional ni la evaluación audiovisual.
- **Causa raíz de la variación del costo:** OPEX real menor al plan y uso intensivo de herramientas gratuitas/académicas.
- **Impacto en el presupuesto:** CV positivo y CPI > 1; la reserva de contingencia (S/ 1,696.00) no se consumió formalmente.

## 4. Estimaciones a la Conclusión (EAC)

Usando CPI acumulado = 1.063 y SPI acumulado = 0.980 (redondeados a 3 decimales; CPI × SPI = 1.04174):

- **Fórmula 1 (EAC = BAC / CPI):** 18,656.00 / 1.063 = **S/ 17,550.33**
- **Fórmula 2 (EAC = BAC / (CPI × SPI)):** 18,656.00 / (1.063 × 0.980) = **S/ 17,908.50**
- **Fórmula 3 (EAC = AC + [(BAC − EV) / (CPI × SPI)]):** 17,200.00 + (373.00 / 1.04174) = **S/ 17,558.05**
- **EAC Seleccionado, Justificación y Explicación:** se selecciona la **Fórmula 1 (S/ 17,550.33)** porque el desempeño de costo es estable (CPI > 1) y el trabajo restante es administrativo de bajo esfuerzo relativo; las fórmulas 2 y 3 penalizan de más el residual de cronograma no técnico. El EAC proyectado permanece bajo el BAC.

**Fin del documento**
