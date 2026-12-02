# Tableros de Control Híbridos (Hybrid Dashboards)

[← Volver al README principal](../../README.md)

- **Proyecto:** WankaEcoLogística Huancayo | **Frecuencia de Actualización:** semanal en sprints; diaria en cierre | **Versión:** 1.0.0 | **Fecha de Corte:** 02/12/2026

## 1. Justificación de Métricas (Principio Less is More)

- **Necesidades de los interesados:** el sponsor académico exige avance de alcance/calidad; el equipo necesita flujo ágil y salud de CI; operaciones necesita producto desplegado.
- **Criterios de selección de KPIs:** máximo seis señales: RAG por componente, SPI/CPI, % EV/BAC, estado de Actions, pendientes de cierre y CSI (= SPI × CPI). Se omiten métricas vanidosas (commits/día sin DoD).

## 2. Tabla Semáforo (RAG Chart) por Componente

| Componente / Entregable | Enfoque | Estado | Observación / Umbral |
|---|---|---|---|
| Backlog EC (épicas/historias) | Adaptativo | 🟢 Verde | Jira proyecto EC en **Listo** / closed |
| Producto PERN desplegado | Predictivo + adaptativo | 🟢 Verde | Vercel + Neon/PostGIS operativos |
| Calidad (CI + Tests + E2E) | Adaptativo | 🟢 Verde | Workflows verdes en `main` (p. ej. `46a0ee9`) |
| Green IT / Lighthouse | Predictivo (RNF sostenibilidad) | 🟢 Verde | Workflow `green-audit.yml` exitoso |
| Documentación de cierre (`docs/04`) | Predictivo | 🟢 Verde | Siete reportes publicados en la ruta consignada |
| Video de proyecto (`docs/05`) | Predictivo | 🟢 Verde | Entregado vía enlace Google Drive en [`docs/05 Video proyecto/`](<../05 Video proyecto/01 Enlace y Ficha del Video V_1_0_0.md>) |

## 3. Gráficos de Desempeño Predictivo y Ágil

### 3.1 Tendencias de Variación y Valor Ganado (Líneas)

```mermaid
xychart-beta
  title "PV / EV / AC acumulados (S/)"
  x-axis [Sprint1, Sprint2, Sprint3, Corte02Dic]
  y-axis "Soles" 0 --> 20000
  line "PV" [4664, 9328, 13992, 18656]
  line "EV" [4200, 8800, 13432, 18283]
  line "AC" [4000, 8200, 12800, 17200]
```

**Interpretación:** EV converge a PV al cierre; AC permanece bajo EV (eficiencia de costo). Fuente cuantitativa: [03 EVM](<03 Reporte de Análisis de Valor Ganado - EVM V_1_0_0.md>).

### 3.2 Flujo Acumulado / Áreas Apiladas (evidencia Jira)

![Flujo acumulado](evidencias/jira-flujo-acumulado.png)

![Informe de estado](evidencias/jira-informes-105.png)

**Interpretación:** el diagrama de flujo acumulado de Jira muestra el paso de **Por hacer** a **Listo**. El informe del espacio totaliza **105** actividades y la leyenda de estado queda solo en **Listo**. El burnup del Sprint 4 está en [05 Radiadores](<05 Radiadores de Información V_1_0_0.md>).

### 3.3 Relación Costo-Cronograma (SPI vs. CPI, tamaño CSI)

| Corte | SPI | CPI | CSI = SPI×CPI |
|---|---:|---:|---:|
| Fin Sprint 3 | 0.960 | 1.049 | 1.007 |
| Corte 02/12/2026 | 0.980 | 1.063 | 1.042 |

```mermaid
quadrantChart
  title SPI vs CPI (corte 02/12/2026)
  x-axis Bajo SPI --> Alto SPI
  y-axis Bajo CPI --> Alto CPI
  quadrant-1 Adelantado y eficiente
  quadrant-2 Atrasado pero eficiente
  quadrant-3 Atrasado e ineficiente
  quadrant-4 Adelantado e ineficiente
  Corte actual: [0.48, 0.63]
```

**Interpretación:** el proyecto está ligeramente detrás solo por cierres administrativos, con eficiencia de costo favorable (cuadrante eficiente).

### 3.4 Medidores de Estado (Gauges) / Barras

```mermaid
xychart-beta
  title "Indicadores de avance y eficiencia al cierre (%)"
  x-axis ["PV/BAC", "EV/BAC", "AC/BAC", "SPI x100", "CPI x100"]
  y-axis "Porcentaje (%)" 0 --> 120
  bar [100.0, 98.0, 92.2, 98.0, 106.3]
```

| Indicador | Valor | Umbral | Lectura |
|---|---:|---|---|
| % Ganado (EV/BAC) | 98.0 % | ≥ 95 % al cierre | 🟢 Verde |
| % Gastado (AC/BAC) | 92.2 % | ≤ 100 % | 🟢 Verde |
| SPI | 0.980 | ≥ 0.95 | 🟡 Ámbar leve |
| CPI | 1.063 | ≥ 1.00 | 🟢 Verde |
| Actions Tests | OK | Verde obligatorio | 🟢 Verde |

**Interpretación:** el tablero prioriza señales accionables; todos los entregables técnicos y audiovisuales se encuentran en verde, y el único ámbar leve en SPI responde al acta administrativa externa pendiente.

**Fin del documento**
