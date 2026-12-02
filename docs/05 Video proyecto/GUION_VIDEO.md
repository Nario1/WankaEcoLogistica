# Guion estructurado del video (5 minutos)

[← Volver a la ficha del video](<01 Enlace y Ficha del Video V_1_0_0.md>) · [README principal](../../README.md)

Graba en https://wanka-ecologistica.vercel.app. Lee el texto de cada bloque a ritmo de conversación. Si se te acaba antes del minuto marcado, vas muy rápido.

| Bloque | Tiempo | Pantalla |
|---|---|---|
| 1. Elevator pitch | 0:00–1:00 | Portada o inicio, sin operar todavía |
| 2. Ingreso y pedidos | 1:00–2:00 | Login, Dashboard y Pedidos |
| 3. Mapa, flota y conductores | 2:00–3:00 | Mapa del pedido, Vehículos y Conductores |
| 4. Rutas | 3:00–4:00 | Planificación de rutas y mapa del recorrido |
| 5. Indicadores y cierre | 4:00–5:00 | Indicadores, exportar, Mi ruta y la URL publicada |

## 1. Elevator pitch (0:00–1:00)

**Muestra:** el nombre del proyecto. Todavía no hagas clic en los módulos.

En Huancayo, la última milla todavía se arma a mano. Un pedido llega por mensaje, el vehículo se anota en una hoja, el conductor se confirma por llamada y la ruta se decide sobre la marcha. Cuando algo cambia, nadie tiene la misma información. Se recorren calles de más, se cruzan horarios y, al cerrar el día, no queda claro cuánto combustible ni cuánto CO₂ costó la jornada.

WankaEcoLogística junta eso en una sola aplicación web. Ahí se registran los pedidos, se administra la flota, se asignan los conductores y se planifican las rutas. El mapa usa coordenadas reales, y el punto de partida es el local del proyecto en Huancayo.

El valor es concreto: menos kilómetros para la misma carga, un estado claro de cada pedido y un número visible de ahorro de distancia y de emisiones. No reemplaza al conductor. Le dice qué entregar, en qué orden y con qué vehículo. Está pensada para un operador local y para quien administra una flota pequeña. Ahora entro al sistema y lo muestro en uso.

## 2. Ingreso y pedidos (1:00–2:00)

**Muestra:** la pantalla de ingreso, luego el Dashboard y después Pedidos. Abre un pedido o el formulario de alta.

Abro la aplicación ya desplegada. Escribo el correo y la clave. El servidor valida la identidad y devuelve un token. Según el rol, el menú cambia. Un administrador ve la operación completa. Un conductor, más adelante, solo ve su ruta. Si alguien se equivoca varias veces, la cuenta se bloquea un momento, para que no se pruebe la clave sin control.

Al entrar estoy en el Dashboard. Resume el día: pedidos, vehículos disponibles y el acceso a indicadores. Desde aquí paso a cada módulo.

Abro Pedidos. La lista no vive en el navegador: cada fila sale de la API y queda en la base de datos. Un pedido tiene producto o carga, peso, prioridad y ventana horaria, con la hora en formato de mañana o tarde. Puedo crear uno, corregirlo o cancelarlo. Cancelar no borra el registro. La baja es lógica, y el historial queda para saber qué se pidió y qué se dejó de entregar.

## 3. Mapa, vehículos y conductores (2:00–3:00)

**Muestra:** el punto de entrega en el mapa, luego Vehículos y Conductores.

Sigo en Pedidos y marco el punto de entrega en el mapa. No copio una latitud a mano. El sistema guarda la coordenada con PostGIS, la extensión geográfica de PostgreSQL. Así la ruta se calcula sobre calles reales, no sobre una línea recta.

Paso a Vehículos. Aquí está la flota: capacidad, estado y si sigue activo. Puedo registrar uno, editarlo o darlo de baja. La baja no destruye la fila. Si ese vehículo ya salió en rutas anteriores, el historial se conserva y solo deja de ofrecerse para planificaciones nuevas.

En Conductores registro a quien maneja. El sistema impide que la misma persona quede asignada dos veces en el mismo horario, y no deja armar una jornada de más de ocho horas. Esas reglas están en el servidor. Si el formulario intentara saltárselas, la API igual las rechaza. Con pedidos, flota y personas listos, ya se puede planificar.

## 4. Planificación de rutas (3:00–4:00)

**Muestra:** Rutas, la recomendación de vehículo y el recorrido en el mapa.

Entro a Rutas. Elijo los pedidos pendientes, el vehículo y el conductor. El sistema recomienda el vehículo activo de menor capacidad que igual pueda llevar la carga. No manda de salida al camión más grande, para no mover de más.

La optimización acepta entre uno y cincuenta pedidos, y usa como máximo el noventa y cinco por ciento de la capacidad. Respeta la prioridad, las ventanas de entrega y los horarios ocupados. Si dos entregas se cruzan, o si el pedido no cabe, no arma una ruta inválida.

El recorrido pasa por calles reales, con TomTom o con OSRM sobre OpenStreetMap. El origen es el local de WankaEcoLogística en Huancayo. Al confirmar quedan la secuencia de paradas, la distancia y una estimación de emisiones que se puede volver a calcular con los mismos datos. Esa cifra alimenta el indicador de CO₂ que abro a continuación.

## 5. Indicadores, Mi ruta y cierre (4:00–5:00)

**Muestra:** Indicadores, el botón de exportar CSV o PDF, y al final la dirección publicada. Si puedes cambiar de usuario, abre Mi ruta.

Abro Indicadores de sostenibilidad. Para el periodo elegido se ve el CO₂, el ahorro de distancia y el nivel de servicio. Son los números para saber si la planificación sirvió, no solo si el camión salió. En la misma pantalla exporto el reporte, en CSV para seguir trabajando los datos, o en PDF para entregarlo. Solo el rol autorizado descarga ese periodo.

El conductor no usa esta pantalla. Con su usuario entra a Mi ruta y ve en el mapa únicamente lo que le asignaron. La aplicación se instala como PWA. Si se corta la conexión, conserva la última ruta para consultarla. Al volver la red, sincroniza. Administrar pedidos o replanificar sigue exigiendo al servidor.

Esto no es una maqueta local. Está publicado en wanka-ecologistica punto vercel punto app. La base geográfica está en Neon con PostGIS, y cada cambio del repositorio pasa por integración continua antes de producción. Así, un operador de Huancayo deja la hoja de cálculo y pasa a planificar, seguir y medir sus entregas en un solo lugar.
