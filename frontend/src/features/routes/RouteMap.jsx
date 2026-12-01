import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import PlaceRoundedIcon from "@mui/icons-material/PlaceRounded";
import RouteRoundedIcon from "@mui/icons-material/RouteRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import WarehouseRoundedIcon from "@mui/icons-material/WarehouseRounded";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { formatTime } from "../../utils/format";
import { DISPATCH_DEPOT } from "../shared/depot";

const HUANCAYO_CENTER = [-12.0651, -75.2049];

function popupHtml(title, lines) {
  return `<strong>${title}</strong><br/>${lines.join("<br/>")}`;
}

function createDepotIcon() {
  return L.divIcon({
    className: "",
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    html: `<div style="width:30px;height:30px;border-radius:50%;background:#142D45;color:#fff;border:3px solid #fff;box-shadow:0 3px 10px rgba(20,45,69,0.45);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;">D</div>`,
  });
}

function createStopIcon(orderNumber) {
  return L.divIcon({
    className: "",
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    html: `<div style="width:28px;height:28px;border-radius:50%;background:#16A36A;color:#fff;border:2.5px solid #fff;box-shadow:0 3px 10px rgba(8,116,67,0.45);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;">${orderNumber}</div>`,
  });
}

export default function RouteMap({ route, stops, navigation, loading }) {
  const mapNodeRef = useRef(null);
  const mapRef = useRef(null);
  const layerRef = useRef(null);

  useEffect(() => {
    if (!mapNodeRef.current || mapRef.current) return undefined;

    const map = L.map(mapNodeRef.current, {
      center: HUANCAYO_CENTER,
      zoom: 13,
      scrollWheelZoom: true,
    });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    layerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layers = layerRef.current;
    if (!map || !layers) return;

    const nextStopPositions = stops.map((stop) => [
      stop.latitude,
      stop.longitude,
    ]);
    const nextDepot = [DISPATCH_DEPOT.latitude, DISPATCH_DEPOT.longitude];
    const nextRoad = navigation?.geometry ?? [];
    const nextMarkers = route ? [nextDepot, ...nextStopPositions] : [];
    const nextPositions = nextRoad.length ? nextRoad : nextMarkers;

    layers.clearLayers();

    if (nextRoad.length > 1) {
      L.polyline(nextRoad, {
        color: "#087443",
        weight: 5,
        opacity: 0.88,
      }).addTo(layers);
    }

    if (route) {
      L.marker(nextDepot, { icon: createDepotIcon() })
        .bindPopup(
          popupHtml(DISPATCH_DEPOT.name, [
            "Origen: local de despacho",
            `${DISPATCH_DEPOT.latitude}, ${DISPATCH_DEPOT.longitude}`,
          ]),
        )
        .addTo(layers);
    }

    stops.forEach((stop, index) => {
      L.marker(nextStopPositions[index], {
        icon: createStopIcon(stop.deliveryOrder ?? index + 1),
      })
        .bindPopup(
          popupHtml(`Parada ${stop.deliveryOrder ?? index + 1}`, [
            stop.productName ?? "",
            stop.address ?? "",
            `${stop.weightKg} kg · ${formatTime(stop.windowStart)}-${formatTime(stop.windowEnd)}`,
          ]),
        )
        .addTo(layers);
    });

    if (nextPositions.length === 1) {
      map.setView(nextPositions[0], 15);
    } else if (nextPositions.length > 1) {
      map.fitBounds(nextPositions, { padding: [36, 36] });
    } else {
      map.setView(HUANCAYO_CENTER, 13);
    }

    map.invalidateSize();
  }, [navigation, route, stops]);

  return (
    <Card variant="outlined" sx={{ mt: 3, p: { xs: 1.75, sm: 2.5 } }}>
      <Stack spacing={2}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={1.5}
          sx={{
            justifyContent: "space-between",
            alignItems: { md: "center" },
          }}
        >
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Mapa de la ruta optimizada
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {loading
                ? "Preparando trazado y paradas…"
                : route && stops.length
                  ? "La línea sigue calles transitables desde el local hasta las paradas en el orden calculado."
                  : "Seleccione una ruta optimizada para visualizar su recorrido y secuencia de paradas."}
            </Typography>
          </Box>

          {route ? (
            <Stack
              direction="row"
              spacing={1}
              useFlexGap
              sx={{ flexWrap: "wrap" }}
            >
              <Chip
                icon={<LocalShippingRoundedIcon />}
                label={route.vehiclePlate || "Vehículo"}
                color="primary"
              />
              <Chip
                icon={<RouteRoundedIcon />}
                label={`${navigation?.distanceKm ?? route.distanceKm ?? 0} km`}
                variant="outlined"
              />
              <Chip
                icon={<ScheduleRoundedIcon />}
                label={`${navigation?.durationMinutes ?? "—"} min`}
                variant="outlined"
              />
              <Chip
                icon={<PlaceRoundedIcon />}
                label={
                  stops.length === 1 ? "1 parada" : `${stops.length} paradas`
                }
                color="info"
              />
            </Stack>
          ) : null}
        </Stack>

        <Grid container spacing={2}>
          <Grid
            size={{
              xs: 12,
              lg: route && (stops.length > 0 || loading) ? 8 : 12,
            }}
          >
            <Box sx={{ position: "relative" }}>
              {loading && (
                <Skeleton
                  variant="rounded"
                  width="100%"
                  sx={{
                    height: { xs: 360, md: 460 },
                    position: "absolute",
                    inset: 0,
                    zIndex: 400,
                  }}
                />
              )}
              <Box
                ref={mapNodeRef}
                role="region"
                aria-label="Mapa de la ruta"
                sx={{
                  height: { xs: 360, md: 460 },
                  borderRadius: 2.5,
                  overflow: "hidden",
                  border: 1,
                  borderColor: "divider",
                }}
              />
            </Box>
          </Grid>

          {route && (stops.length > 0 || loading) && (
            <Grid size={{ xs: 12, lg: 4 }}>
              <Box
                sx={{
                  height: { lg: 460 },
                  display: "flex",
                  flexDirection: "column",
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 2.5,
                  p: 2,
                  bgcolor: "background.default",
                }}
              >
                <Typography
                  variant="subtitle2"
                  fontWeight={700}
                  sx={{ mb: 1.5 }}
                >
                  Secuencia de paradas
                </Typography>

                {loading ? (
                  <Stack spacing={1.25}>
                    {[0, 1, 2, 3].map((idx) => (
                      <Skeleton key={idx} variant="rounded" height={58} />
                    ))}
                  </Stack>
                ) : (
                  <Stack
                    spacing={1}
                    sx={{ overflowY: "auto", pr: 0.5, flex: 1 }}
                  >
                    <Stack
                      direction="row"
                      spacing={1.25}
                      sx={(theme) => ({
                        p: 1.25,
                        borderRadius: 2,
                        bgcolor: alpha(
                          "#142D45",
                          theme.palette.mode === "dark" ? 0.55 : 0.06,
                        ),
                        border: "1px solid",
                        borderColor: "divider",
                        alignItems: "center",
                      })}
                    >
                      <Box
                        sx={{
                          width: 26,
                          height: 26,
                          borderRadius: "50%",
                          bgcolor: "#142D45",
                          color: "#FFFFFF",
                          display: "grid",
                          placeItems: "center",
                          fontSize: 11,
                          fontWeight: 800,
                          flexShrink: 0,
                        }}
                      >
                        <WarehouseRoundedIcon sx={{ fontSize: 15 }} />
                      </Box>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="caption" fontWeight={700}>
                          Origen: {DISPATCH_DEPOT.name}
                        </Typography>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ display: "block" }}
                        >
                          Punto de partida
                        </Typography>
                      </Box>
                    </Stack>

                    <Divider />

                    {stops.map((stop, idx) => (
                      <Stack
                        key={stop.id}
                        direction="row"
                        spacing={1.25}
                        sx={{
                          p: 1.25,
                          borderRadius: 2,
                          bgcolor: "background.paper",
                          border: "1px solid",
                          borderColor: "divider",
                          alignItems: "flex-start",
                        }}
                      >
                        <Box
                          sx={{
                            width: 24,
                            height: 24,
                            borderRadius: "50%",
                            bgcolor: "#16A36A",
                            color: "#FFFFFF",
                            display: "grid",
                            placeItems: "center",
                            fontSize: 12,
                            fontWeight: 700,
                            flexShrink: 0,
                            mt: 0.2,
                          }}
                        >
                          {stop.deliveryOrder ?? idx + 1}
                        </Box>
                        <Box sx={{ minWidth: 0, flex: 1 }}>
                          <Typography variant="body2" fontWeight={600} noWrap>
                            {stop.productName || `Parada ${idx + 1}`}
                          </Typography>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            noWrap
                            sx={{ display: "block" }}
                          >
                            {stop.address}
                          </Typography>
                          <Typography
                            variant="caption"
                            color="primary.main"
                            sx={{ fontWeight: 600 }}
                          >
                            {stop.weightKg} kg · {formatTime(stop.windowStart)}–
                            {formatTime(stop.windowEnd)}
                          </Typography>
                        </Box>
                      </Stack>
                    ))}
                  </Stack>
                )}
              </Box>
            </Grid>
          )}
        </Grid>

        <Stack
          direction="row"
          spacing={2.5}
          useFlexGap
          sx={{ flexWrap: "wrap", alignItems: "center" }}
        >
          <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                bgcolor: "#142D45",
              }}
            />
            <Typography variant="caption" color="text.secondary">
              Origen (Local de despacho)
            </Typography>
          </Stack>
          <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                bgcolor: "#16A36A",
              }}
            />
            <Typography variant="caption" color="text.secondary">
              Destinos ordenados (1…N)
            </Typography>
          </Stack>
          <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                width: 18,
                height: 4,
                borderRadius: 99,
                bgcolor: "#087443",
              }}
            />
            <Typography variant="caption" color="text.secondary">
              Trazado vial real
            </Typography>
          </Stack>
        </Stack>

        {route && navigation && (
          <Alert severity={navigation.trafficConsidered ? "success" : "info"}>
            Tiempo estimado de viaje: {navigation.durationMinutes} min
            {navigation.distanceKm != null
              ? ` · ${navigation.distanceKm} km`
              : ""}
            . Trazado de {navigation.provider}.
            {navigation.trafficConsidered
              ? navigation.trafficDelayMinutes > 0
                ? ` Tráfico incluido; demora adicional: ${navigation.trafficDelayMinutes} min.`
                : " Tráfico incluido, sin demora adicional."
              : " El tráfico en tiempo real requiere configurar TOMTOM_API_KEY en el backend."}
          </Alert>
        )}
        {route && !navigation && !loading && (
          <Alert severity="warning">
            No se pudo obtener el trazado vial. No se dibuja una línea recta
            como si fuera una ruta válida.
          </Alert>
        )}
      </Stack>
    </Card>
  );
}

RouteMap.propTypes = {
  route: PropTypes.shape({
    vehiclePlate: PropTypes.string,
    distanceKm: PropTypes.number,
  }),
  stops: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      latitude: PropTypes.number.isRequired,
      longitude: PropTypes.number.isRequired,
      deliveryOrder: PropTypes.number,
      address: PropTypes.string,
      productName: PropTypes.string,
      weightKg: PropTypes.number,
      windowStart: PropTypes.string,
      windowEnd: PropTypes.string,
    }),
  ).isRequired,
  loading: PropTypes.bool,
  navigation: PropTypes.shape({
    provider: PropTypes.string.isRequired,
    trafficConsidered: PropTypes.bool.isRequired,
    distanceKm: PropTypes.number.isRequired,
    durationMinutes: PropTypes.number.isRequired,
    trafficDelayMinutes: PropTypes.number,
    geometry: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.number).isRequired)
      .isRequired,
  }),
};
