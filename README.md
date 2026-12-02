# WankaEcoLogística Huancayo

Aplicación web para gestionar la logística de última milla en Huancayo. El sistema administra pedidos, vehículos, conductores y rutas, y optimiza entregas desde el local de WankaEcoLogística ubicado en `-12.07201013486951, -75.20516872975998`.

Este es el único README general del proyecto. Los entregables específicos se encuentran organizados por sprint dentro de [`docs/03 Implementación/`](<docs/03 Implementación/>).

Para recorrer toda la documentación en orden, consulte el [índice central de documentación](<docs/00 Índice de documentación.md>).

## Cierre del proyecto (evaluación final)

Fecha de corte documental: **02/12/2026**. Artefactos en [`docs/04 Cierre/`](<docs/04 Cierre/01 Reporte de Estado V_1_0_0.md>):

1. [01 Reporte de Estado](<docs/04 Cierre/01 Reporte de Estado V_1_0_0.md>)
2. [02 Reporte de Variación](<docs/04 Cierre/02 Reporte de Variación V_1_0_0.md>)
3. [03 Análisis de Valor Ganado - EVM](<docs/04 Cierre/03 Reporte de Análisis de Valor Ganado - EVM V_1_0_0.md>)
4. [04 Tableros de Control - Híbridos](<docs/04 Cierre/04 Tableros de Control - Híbridos V_1_0_0.md>)
5. [05 Radiadores de Información](<docs/04 Cierre/05 Radiadores de Información V_1_0_0.md>)
6. [06 Reporte Final del Proyecto](<docs/04 Cierre/06 Reporte Final del Proyecto V_1_0_0.md>)
7. [07 Lecciones Aprendidas](<docs/04 Cierre/07 Reporte Final de Lecciones Aprendidas V_1_0_0.md>)

**Evidencia Audiovisual (Video MP4):** [Ver video del proyecto en Google Drive](https://drive.google.com/file/d/1_zzJjO65quKSpNOhc--hVlQM4s9S68eW/view?usp=sharing) — Producción de video en formato `.mp4` (~5 minutos: ~1 minuto de Elevator Pitch y ~4 minutos de demostración técnica funcional). Ficha y guion en [`docs/05 Video proyecto/`](<docs/05 Video proyecto/01 Enlace y Ficha del Video V_1_0_0.md>).

## Estado de CI/CD (Inspección 5)

[![CI](https://github.com/Nario1/WankaEcoLogistica/actions/workflows/ci.yml/badge.svg)](https://github.com/Nario1/WankaEcoLogistica/actions/workflows/ci.yml)
[![Tests](https://github.com/Nario1/WankaEcoLogistica/actions/workflows/tests.yml/badge.svg)](https://github.com/Nario1/WankaEcoLogistica/actions/workflows/tests.yml)
[![Deploy Production](https://github.com/Nario1/WankaEcoLogistica/actions/workflows/deploy-production.yml/badge.svg)](https://github.com/Nario1/WankaEcoLogistica/actions/workflows/deploy-production.yml)
[![Green IT & Performance Audit](https://github.com/Nario1/WankaEcoLogistica/actions/workflows/green-audit.yml/badge.svg)](https://github.com/Nario1/WankaEcoLogistica/actions/workflows/green-audit.yml)

Workflows en [`.github/workflows/`](.github/workflows/): `ci.yml`, `tests.yml`, `deploy-production.yml` y `green-audit.yml`.

Para el go-live posterior configure los secrets `DEPLOY_HOOK_URL`, `PRODUCTION_URL` y `VITE_API_URL` (paso a paso en [Guía de despliegue](<docs/03 Implementación/Guia de despliegue V_1_0_0.md>)). Mientras tanto, cada push a `main` ya genera el artefacto `frontend-dist`.

## Estado actual

Los incrementos documentados de los Sprints 01, 2 y 3 están disponibles para desarrollo local:

- CRUD completo de pedidos, vehículos, conductores y rutas.
- Bajas lógicas para conservar historial y auditoría.
- Autenticación JWT, control RBAC y bloqueo temporal por intentos fallidos.
- Coordenadas geográficas almacenadas con PostgreSQL/PostGIS.
- Selección de la ubicación de los pedidos directamente en el mapa.
- Identificación del producto o carga, peso, prioridad y ventana horaria.
- Fechas y horas presentadas con controles AM/PM.
- Planificación integrada de pedidos, vehículo, conductor y horario.
- Recomendación del vehículo activo de menor capacidad suficiente.
- Optimización de entre 1 y 50 pedidos usando como máximo el 95 % de la capacidad nominal.
- Validación de prioridad, ventanas de entrega, solapamientos y jornada máxima de ocho horas.
- Trazado por calles reales mediante TomTom Routing o OSRM/OpenStreetMap.
- Cálculo reproducible de emisiones.

El Sprint 03 agrega el adaptador cartográfico, la consulta **Mi ruta** para el conductor autenticado y una PWA que conserva la última ruta cargada. El funcionamiento sin conexión cubre la consulta cacheada; no implica que las operaciones de administración o planificación estén disponibles offline. El alcance, la demostración, las métricas de calidad, seguridad y accesibilidad, los impedimentos y sus límites de evidencia se detallan en el [paquete documental del Sprint 03](<docs/03 Implementación/Sprint 03/01 Revisión del Sprint V_1_0_0.md>).

El Sprint 04 cierra EP-04 con indicadores (US-006), exportación de reportes (US-008) y recuperación de servicio (EN-003). El paquete documental de cierre (Inspección 5: revisión, retrospectiva, Playwright y usabilidad SUS) está en [Sprint 04](<docs/03 Implementación/Sprint 04/01 Revisión del Sprint V_1_0_0.md>). La Inspección 04 Green IT (ocho optimizaciones PERN, Lighthouse/SWDM y evidencias) se entrega en la carpeta consignada [reduccion del impacto ambiental](<docs/03 Implementación/reduccion del impacto ambiental/01 Informe de reduccion del impacto ambiental V_1_0_0.md>).

En Jira, el proyecto **EC** (épicas, historias, habilitadores y sprints 1–4) figura en estado **Listo** / **closed**.

## Historias implementadas

| Sprint | Ítem | Resultado |
|---|---|---|
| 1 | US-001 | Registrar, consultar, editar y cancelar pedidos validados. |
| 1 | US-002 | Registrar, consultar, editar y dar de baja vehículos. |
| 1 | US-003 | Gestionar conductores y asignaciones sin solapamientos. |
| 1 | EN-002 | Autenticación, RBAC y bloqueo temporal. |
| 1 | EN-006 | Persistencia PostGIS y cálculo reproducible de emisiones. |
| 2 | US-004 | Optimizar hasta 50 pedidos respetando capacidad, prioridad, ventanas y disponibilidad. |
| 2 | EN-001 | Medir el rendimiento con 50 puntos y objetivo P95 máximo de 3,5 segundos. |
| 2 | EN-007 | Mantener pruebas, cobertura, migraciones, OpenAPI y documentación sincronizados. |
| 3 | EN-005 | Adaptador de mapas/tráfico (OSRM, TomTom, stub) desacoplado del dominio. |
| 3 | US-005 | Conductor consulta su ruta asignada en el mapa (**Mi ruta**). |
| 3 | EN-004 | PWA offline con caché de última ruta y sincronización al reconectar. |
| 4 | US-006 | Consultar indicadores de CO₂, ahorro de distancia y nivel de servicio. |
| 4 | US-008 | Exportar reportes CSV/PDF por periodo autorizado. |
| 4 | EN-003 | Recuperación de servicio con respaldo, monitoreo y RTO/RPO. |
| 4 | Green IT | Ocho optimizaciones PERN, Lighthouse/SWDM y estándares documentados. |

US-007 está **Listo** en Jira (EC-11). El detalle del backlog y riesgos se mantiene en [Artefactos Jira](<docs/02 Planificación/02 Artefactos Jira V_1_0_0.md>) y [Registro de riesgos](<docs/02 Planificación/03 Registro de riesgos V_1_1_0.md>).

## Arquitectura y tecnologías

- `frontend/`: React 19, Vite 8, Material UI 9, Leaflet y React Leaflet.
- `backend/`: Node.js 20+, Express 5, JWT y bcrypt, organizado en rutas, servicios y repositorios.
- `backend/migrations/`: migraciones incrementales de PostgreSQL/PostGIS.
- `backend/test/`: pruebas de API, servicios, optimización, navegación y PostGIS.
- `docs/`: documentación de inicio, planificación e implementación.

El contrato HTTP está disponible en [backend/openapi.yaml](backend/openapi.yaml) y corresponde a OpenAPI `3.1.0`, versión documental `0.3.0`.

## Estructura del proyecto

```text
WankaEcoLogistica/
├── README.md                    # Guía general, estado e instalación
├── CODE_QUALITY.md              # Estándares técnicos y de calidad
├── docs/
│   ├── 00 Índice de documentación.md
│   ├── 01 Inicio/               # Alcance, requisitos, usuarios y arquitectura
│   ├── 02 Planificación/        # Backlog, Jira, riesgos y presupuesto
│   ├── 03 Implementación/
│   │   ├── Sprint 01/            # Base operativa y seguridad
│   │   ├── Sprint 02/            # Optimización, evidencia y retrospectiva
│   │   ├── Sprint 03/            # Revisión, retrospectiva, calidad, seguridad y accesibilidad
│   │   ├── Sprint 04/            # Inspección 5: revisión, retrospectiva, Playwright, SUS
│   │   └── reduccion del impacto ambiental/  # Inspección 04 Green IT (informes)
│   ├── 04 Cierre/               # Evaluación final: estado, EVM, radiadores, lecciones
│   └── 05 Video proyecto/       # Evidencia audiovisual (enlace MP4 y guion)
├── evidencias/                  # Lighthouse/SWDM, cobertura, Sonar y capturas
├── .github/workflows/           # ci.yml, tests.yml, deploy-production.yml
├── backend/
│   ├── migrations/              # Migraciones SQL incrementales
│   ├── scripts/                 # Migración y creación del administrador
│   ├── src/
│   │   ├── config/              # Entorno y conexión PostgreSQL
│   │   ├── infrastructure/      # Repositorios PostgreSQL y proveedores viales
│   │   ├── modules/             # Auth, pedidos, flota, rutas y optimización
│   │   └── shared/              # Errores, validación y utilidades HTTP
│   ├── test/                    # Pruebas unitarias, API e integración
│   └── openapi.yaml             # Contrato HTTP OpenAPI 3.1
└── frontend/
    └── src/
        ├── api/                 # Cliente HTTP
        ├── auth/                # Sesión e inicio de sesión
        ├── dashboard/           # Navegación y estructura visual
        ├── features/            # Pedidos, vehículos, conductores y rutas
        ├── shared-theme/        # Tema y componentes visuales MUI
        └── utils/               # Formatos de fecha y hora
```

### Responsabilidad de las carpetas

| Ruta | Responsabilidad |
|---|---|
| `docs/01 Inicio/` | Define el proyecto y sus requisitos. |
| `docs/02 Planificación/` | Organiza backlog, riesgos, presupuesto y sprints. |
| `docs/03 Implementación/Sprint N/` | Conserva la evidencia documental de cada sprint. |
| `docs/04 Cierre/` | Reportes de cierre, EVM, tableros y lecciones aprendidas. |
| `docs/05 Video proyecto/` | Evidencia audiovisual: video MP4 (~5 min: ~1 min Elevator Pitch + ~4 min demo técnica) y guion. |
| `backend/src/modules/` | Implementa casos de uso y endpoints por dominio. |
| `backend/src/infrastructure/` | Conecta servicios con PostgreSQL, OSRM y TomTom. |
| `backend/test/` | Verifica reglas, permisos, rendimiento e integraciones. |
| `frontend/src/features/` | Implementa las pantallas funcionales del sistema. |

## Requisitos

- Node.js 20 o superior.
- npm.
- PostgreSQL 15 o superior.
- Extensión PostGIS habilitada.
- Una clave TomTom opcional para rutas con tráfico.

## Inicio rápido en Windows

El flujo resumido del README anterior se conserva. Después de configurar las variables descritas en las siguientes secciones, ejecute:

```powershell
# Terminal 1
cd backend
npm install
Copy-Item .env.example .env
npm run db:migrate
npm run db:seed
npm run dev
```

```powershell
# Terminal 2
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Abra `http://localhost:5174`. Vite está configurado con `strictPort`; si el puerto está ocupado, libérelo antes de iniciar el frontend. La API responde en `http://localhost:3000` y su estado se consulta en `http://localhost:3000/health`.

## Configuración del backend

Desde la raíz del proyecto:

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Configure `backend/.env`:

```dotenv
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://postgres:TU_PASSWORD@localhost:5432/wanka_ecologistica
DATABASE_SSL=false
JWT_SECRET=reemplace-por-un-secreto-de-al-menos-32-caracteres
JWT_EXPIRES_IN=15m
CORS_ORIGIN=http://localhost:5174
OSRM_BASE_URL=https://router.project-osrm.org
TOMTOM_API_KEY=
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=reemplace-por-una-contrasena-segura
```

`ADMIN_PASSWORD` debe tener al menos 12 caracteres. `JWT_SECRET` debe tener al menos 32. No suba `backend/.env` ni claves reales a Git.

Prepare la base y el usuario administrador:

```powershell
npm run db:migrate
npm run db:seed
```

Inicie la API:

```powershell
npm run dev
```

La API estará disponible en `http://localhost:3000` y su verificación de salud en `http://localhost:3000/health`.

## Configuración del frontend

En otra terminal:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

La variable esperada es:

```dotenv
VITE_API_URL=http://localhost:3000/api
```

Abra `http://localhost:5174` e inicie sesión con el administrador configurado en el backend.

## Navegación y tráfico

El backend selecciona el proveedor automáticamente:

- Con `TOMTOM_API_KEY`, utiliza TomTom Routing con tráfico actual o histórico, según la hora de salida.
- Sin `TOMTOM_API_KEY`, utiliza OSRM/OpenStreetMap como respaldo para respetar la red vial y sentidos de circulación, sin afirmar tráfico en tiempo real.

Después de modificar `TOMTOM_API_KEY`, reinicie el backend y optimice una ruta nueva. El mapa indicará el proveedor empleado. Las credenciales y coordenadas de la operación se envían al proveedor configurado; use infraestructura propia si la política de privacidad lo exige.

## Flujo principal del Sprint 02

1. Registrar pedidos con producto, dirección, ubicación, peso, prioridad y ventana.
2. Registrar vehículos y conductores activos.
3. Abrir **Planificación de rutas** y seleccionar entre 1 y 50 pedidos pendientes.
4. Revisar el vehículo recomendado, el conductor y el horario sugerido.
5. Confirmar la creación y optimización.
6. Abrir **Ver mapa** para consultar origen, paradas, geometría vial, distancia, duración y tráfico.

Si ninguna unidad cumple el 95 % de capacidad segura, el sistema rechaza el lote completo y solicita reducirlo, reprogramarlo o registrar otra unidad.

## CRUD operativo

| Recurso | Operaciones | Baja lógica |
|---|---|---|
| Pedidos | Listar, consultar, crear, editar y eliminar | `CANCELLED` |
| Vehículos | Listar, consultar, crear, editar y eliminar | `OUT_OF_SERVICE` |
| Conductores | Listar, consultar, crear, editar y eliminar | `INACTIVE` |
| Rutas | Listar, consultar, crear, editar, asignar conductor y eliminar | `CANCELLED` |

La eliminación física no se utiliza porque estos recursos participan en relaciones históricas y registros de auditoría.

## Calidad y pruebas

Backend:

```powershell
cd backend
npm test
npm run lint
npm run format:check
```

Frontend:

```powershell
cd frontend
npm run lint
npm run format:check
npm run build
```

### Resultados registrados para el Sprint 03

| Ejecución documentada | Resultado | Alcance y condición |
|---|---|---|
| Cierre técnico del Sprint 03 | El equipo registró backend 34/34 con PostGIS y Playwright 3/3 | Resultado histórico consignado en [01 Revisión](<docs/03 Implementación/Sprint 03/01 Revisión del Sprint V_1_0_0.md>); no se adjunta salida de consola ni artefacto de CI, y no se volvió a ejecutar en esta actualización. Las pruebas PostGIS requieren una base aislada con PostGIS y `TEST_DATABASE_URL`. |
| SonarQube, 2026-10-28 | Quality Gate **PASSED**; cobertura 65,4 %; duplicación 2,2 %; 3 bugs, 0 vulnerabilidades, 1 code smell y 0 hotspots | Métricas del snapshot analizado; el Gate aprobado coexistía con incidencias abiertas. La captura está en [SonarQube](evidencias/SonarqubeWankaecologistica.png) y el análisis en [Calidad de código](<docs/03 Implementación/Sprint 03/03 Calidad de código V_1_0_0.md>). |

Estas cifras pertenecen a ejecuciones y alcances diferentes; no deben sumarse ni presentarse como una verificación actual del árbol de trabajo. Reejecute los comandos de esta sección después de modificar el código y registre fecha, commit, configuración de base y resultados nuevos. El análisis de seguridad y la evaluación WCAG describen también sus límites de alcance en los documentos [OWASP](<docs/03 Implementación/Sprint 03/04 OWASP V_1_0_0.md>) y [WCAG](<docs/03 Implementación/Sprint 03/05 WCAG V_1_0_0.md>).

En una ejecución local, la prueba de integración PostGIS se omite si `TEST_DATABASE_URL` no está configurada. El workflow de CI prepara una instancia PostGIS; para ejecutar la integración local, use una base aislada, nunca la de desarrollo o producción:

```dotenv
TEST_DATABASE_URL=postgresql://postgres:TU_PASSWORD@localhost:5432/wanka_ecologistica_test
```

No utilice la base de desarrollo o producción como base de pruebas.

## Estructura de documentación

También puede utilizar el [índice documental central](<docs/00 Índice de documentación.md>) para seguir el recorrido completo entre fases y sprints.

### Inicio

1. [Selección del enfoque](<docs/01 Inicio/01. Selección del enfoque del proyecto V_1_0_0.md>)
2. [Acta de Constitución](<docs/01 Inicio/02. Acta de Constitución V_1_0_0.md>)
3. [Declaración de la visión](<docs/01 Inicio/03. Declaración de la visión V_1_0_0.md>)
4. [Supuestos y restricciones](<docs/01 Inicio/04. Registro de supuestos y restricciones V_1_0_0.md>)
5. [Registro de interesados](<docs/01 Inicio/05. Registro de interesados V_1_0_0.md>)
6. [Requisitos funcionales](<docs/01 Inicio/06. Requisitos funcionales V_1_0_0.md>)
7. [Requisitos no funcionales](<docs/01 Inicio/07. Requisitos no funcionales V_1_0_0.md>)
8. [Usuarios](<docs/01 Inicio/08. Usuarios V_1_0_0.md>)
9. [Reglas de negocio](<docs/01 Inicio/09. Reglas de negocio V_1_0_0.md>)
10. [Stack tecnológico](<docs/01 Inicio/10. Stack tecnológico V_1_0_0.md>)
11. [Base de datos](<docs/01 Inicio/11. Base de datos V_1_0_0.md>)
12. [Arquitectura C4](<docs/01 Inicio/12. Modelo C4 V_1_0_0.md>)
13. [Restricciones](<docs/01 Inicio/13. Restricciones V_1_0_0.md>)

### Planificación

1. [Transformación a ágil y backlog](<docs/02 Planificación/01 Transformando a ágil V_1_0_0.md>)
2. [Artefactos Jira](<docs/02 Planificación/02 Artefactos Jira V_1_0_0.md>)
3. [Registro de riesgos](<docs/02 Planificación/03 Registro de riesgos V_1_1_0.md>)
4. [Presupuesto](<docs/02 Planificación/04 Presupuesto del proyecto V_1_0_0.md>)

### Estándares del repositorio

- [Estándares de calidad](CODE_QUALITY.md)

### Sprint 01

- [Informe de estado](<docs/03 Implementación/Sprint 01/01 Informe de estado del proyecto V_1_0_0.md>)
- [Registro de impedimentos](<docs/03 Implementación/Sprint 01/02 Registro de Impedimentos V_1_0_0.md>)
- [Revisión del Sprint](<docs/03 Implementación/Sprint 01/03 Revisión del Sprint V_1_0_0.md>)
- [Retrospectiva](<docs/03 Implementación/Sprint 01/04 Retrospectiva del Sprint V_1_0_0.md>)

### Sprint 02

- [Informe de estado](<docs/03 Implementación/Sprint 02/01 Informe de estado del proyecto V_1_0_0.md>)
- [Registro de impedimentos](<docs/03 Implementación/Sprint 02/02 Registro de Impedimentos V_1_0_0.md>)
- [Revisión del Sprint](<docs/03 Implementación/Sprint 02/03 Revisión del Sprint V_1_0_0.md>)
- [Retrospectiva](<docs/03 Implementación/Sprint 02/04 Retrospectiva del Sprint V_1_0_0.md>)

### Sprint 03

- [Revisión del sprint](<docs/03 Implementación/Sprint 03/01 Revisión del Sprint V_1_0_0.md>)
- [Retrospectiva del sprint](<docs/03 Implementación/Sprint 03/02 Retrospectiva del Sprint V_1_0_0.md>)
- [Calidad de código](<docs/03 Implementación/Sprint 03/03 Calidad de código V_1_0_0.md>)
- [OWASP Top 10 2025](<docs/03 Implementación/Sprint 03/04 OWASP V_1_0_0.md>)
- [Accesibilidad WCAG](<docs/03 Implementación/Sprint 03/05 WCAG V_1_0_0.md>)

### Sprint 04 (Inspección 5 — cierre)

- [Revisión del sprint](<docs/03 Implementación/Sprint 04/01 Revisión del Sprint V_1_0_0.md>)
- [Retrospectiva del sprint](<docs/03 Implementación/Sprint 04/02 Retrospectiva del Sprint V_1_0_0.md>)
- [Análisis Playwright](<docs/03 Implementación/Sprint 04/03 Analisis PlayWrigth V_1_0_0.md>)
- [Usabilidad SUS](<docs/03 Implementación/Sprint 04/04 Usabilidad V_1_0_0.md>)

### Operación y despliegue

- [Recuperación de servicio EN-003](<docs/03 Implementación/EN-003 Recuperación de servicio V_1_0_0.md>)
- [Guía de despliegue](<docs/03 Implementación/Guia de despliegue V_1_0_0.md>)

### Reducción del impacto ambiental (Inspección 04)

- [Informe de reducción del impacto ambiental](<docs/03 Implementación/reduccion del impacto ambiental/01 Informe de reduccion del impacto ambiental V_1_0_0.md>)
- [Estándares Green IT](<docs/03 Implementación/reduccion del impacto ambiental/02 Estandares Ingeniería de software V_1_0_0.md>)
- [Evidencias Lighthouse / SWDM](evidencias/)
