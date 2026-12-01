# Guion para leer (~5 min)

[← Volver al README de video](README.md) · [README principal](../../README.md)

Lee el texto tal cual. El primer bloque dura cerca de un minuto. El segundo, cerca de cuatro.

## Elevator pitch

En Huancayo, la logística de última milla se gestiona de forma fragmentada. Los pedidos, los vehículos, los conductores y las rutas viven en hojas de cálculo y mensajes, y nadie tiene una sola fuente de verdad.

WankaEcoLogística resuelve eso. Es una aplicación web que centraliza pedidos, flota, rutas e indicadores. Está construida con React, Node, PostgreSQL y PostGIS, y funciona como aplicación instalable.

El valor es concreto: planificar entregas con menos kilómetros, ver el estado de cada pedido y medir el ahorro de distancia y las emisiones de CO₂.

Está pensada para operadores logísticos locales y para quien administra una flota pequeña en Huancayo. Ahora les muestro el sistema en funcionamiento.

## Demostración

Ingreso con el usuario administrador. El sistema autentica con token y, según el rol, muestra solo lo que esa persona puede hacer. Al entrar, el tablero resume la operación del día.

En Pedidos se ve el listado real. Cada pedido tiene producto, peso, prioridad y ventana horaria. Puedo registrar uno nuevo, elegir el punto de entrega en el mapa y editar o cancelar sin borrar el historial. Lo que aparece aquí viene de la API: el frontend no guarda estos datos por su cuenta.

En Vehículos y Conductores se registra la flota y quién la opera. Un vehículo se puede dar de baja sin perder el historial. Un conductor no puede quedar asignado dos veces en el mismo horario.

En Rutas armo la planificación. Elijo pedidos, vehículo y conductor. El sistema recomienda el vehículo activo de menor capacidad que alcance, y optimiza hasta cincuenta pedidos usando como máximo el noventa y cinco por ciento de la capacidad. Respeta prioridad, ventanas de entrega y una jornada máxima de ocho horas. El trazado sigue calles reales, y el origen es el local de WankaEcoLogística en Huancayo.

El conductor, con su propio usuario, abre Mi ruta y ve en el mapa solo la ruta que le asignaron. La aplicación puede instalarse y conserva la última ruta cargada si se corta la conexión.

En Indicadores consulto el CO₂, el ahorro de distancia y el nivel de servicio del periodo. Desde Reportes exporto ese mismo resultado en CSV o en PDF.

El sistema que están viendo está desplegado en wanka-ecologistica.vercel.app. La base de datos geográfica está en Neon con PostGIS, y cada cambio en el repositorio pasa por integración continua antes de llegar a producción.

Con esto, un operador de Huancayo deja de armar la ruta a mano y pasa a planificar, seguir y medir sus entregas en un solo lugar.
