import { useEffect, useMemo, useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import CalendarTodayRoundedIcon from "@mui/icons-material/CalendarTodayRounded";
import Co2RoundedIcon from "@mui/icons-material/Co2Rounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import MapRoundedIcon from "@mui/icons-material/MapRounded";
import RouteRoundedIcon from "@mui/icons-material/RouteRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import PropTypes from "prop-types";
import { cachedApiGet, formatApiError } from "../../api/client";
import { useAuth } from "../../auth/AuthContext";
import MetricCard from "../shared/MetricCard";

function defaultRange() {
  const to = new Date();
  const from = new Date(to.getTime() - 6 * 24 * 60 * 60 * 1000);
  const asInput = (date) => date.toISOString().slice(0, 10);
  return { from: asInput(from), to: asInput(to) };
}

function totalOf(payload) {
  if (Array.isArray(payload)) return payload.length;
  return payload?.pagination?.total ?? payload?.items?.length ?? 0;
}

export default function OverviewPage({ onNavigate }) {
  const { session, logout } = useAuth();
  const range = useMemo(() => defaultRange(), []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [snapshot, setSnapshot] = useState(null);
  const role = session.user.role;
  const isDriver = role === "DRIVER";
  const canSeeOps = ["ADMIN", "OPERATOR", "AUDITOR"].includes(role);

  useEffect(() => {
    if (isDriver) {
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    setError("");
    const countQuery = "page=1&limit=1";
    const indicatorsQuery = new URLSearchParams({
      from: `${range.from}T00:00:00.000Z`,
      to: `${range.to}T23:59:59.999Z`,
    });
    Promise.all([
      cachedApiGet(`/orders?${countQuery}`, { token: session.token }),
      cachedApiGet(`/vehicles?${countQuery}`, { token: session.token }),
      cachedApiGet(`/routes?${countQuery}`, { token: session.token }),
      cachedApiGet(`/indicators?${indicatorsQuery}`, { token: session.token }),
    ])
      .then(([orders, vehicles, routes, indicators]) => {
        if (!active) return;
        setSnapshot({
          orders: totalOf(orders),
          vehicles: totalOf(vehicles),
          routes: totalOf(routes),
          indicators,
        });
      })
      .catch((requestError) => {
        if (requestError.status === 401) {
          logout();
          return;
        }
        if (active) setError(formatApiError(requestError));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isDriver, logout, range.from, range.to, session.token]);

  if (isDriver) {
    return (
      <Box sx={{ width: "100%", maxWidth: 1600 }}>
        <Card
          sx={(theme) => ({
            p: { xs: 3, sm: 4 },
            background: `linear-gradient(135deg, ${alpha(
              theme.palette.primary.main,
              0.1,
            )} 0%, ${alpha(theme.palette.info.main, 0.05)} 100%)`,
          })}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={3}
            sx={{
              alignItems: { sm: "center" },
              justifyContent: "space-between",
            }}
          >
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <Box
                sx={(theme) => ({
                  width: 52,
                  height: 52,
                  borderRadius: 3,
                  display: "grid",
                  placeItems: "center",
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  flexShrink: 0,
                  boxShadow: `0 8px 18px -6px ${alpha(
                    theme.palette.primary.main,
                    0.5,
                  )}`,
                })}
              >
                <MapRoundedIcon />
              </Box>
              <Box>
                <Typography component="h1" variant="h5" fontWeight={700}>
                  Dashboard de campo
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                  Consulte su ruta asignada, paradas pendientes y navegación del
                  día.
                </Typography>
              </Box>
            </Stack>
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForwardRoundedIcon />}
              onClick={() => onNavigate?.("field")}
              sx={{ flexShrink: 0 }}
            >
              Ir a Mi ruta
            </Button>
          </Stack>
        </Card>
      </Box>
    );
  }

  const indicators = snapshot?.indicators;
  const hasIndicators = indicators?.hasData === true;

  return (
    <Box sx={{ width: "100%", maxWidth: 1600 }}>
      <Stack spacing={3}>
        <Card
          sx={(theme) => ({
            p: { xs: 2.5, sm: 3.5 },
            position: "relative",
            overflow: "hidden",
            background: `linear-gradient(135deg, ${alpha(
              theme.palette.primary.main,
              0.1,
            )} 0%, ${alpha(theme.palette.info.main, 0.05)} 60%, transparent 100%)`,
          })}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            sx={{
              alignItems: { md: "center" },
              justifyContent: "space-between",
            }}
          >
            <Box>
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: "center", mb: 1, flexWrap: "wrap" }}
              >
                <Chip
                  icon={<CalendarTodayRoundedIcon />}
                  label={`Últimos 7 días (${range.from} – ${range.to})`}
                  color="primary"
                />
              </Stack>
              <Typography component="h1" variant="h4" fontWeight={800}>
                Dashboard operativo
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                Hola, <strong>{session.user.name}</strong>. Este es el resumen
                operativo y ambiental de los últimos 7 días.
              </Typography>
            </Box>

            {canSeeOps ? (
              <Stack
                direction="row"
                spacing={1}
                useFlexGap
                sx={{ flexWrap: "wrap", flexShrink: 0 }}
              >
                <Button
                  variant="contained"
                  startIcon={<RouteRoundedIcon />}
                  onClick={() => onNavigate?.("routes")}
                >
                  Rutas
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<AssignmentRoundedIcon />}
                  onClick={() => onNavigate?.("orders")}
                >
                  Pedidos
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<InsightsRoundedIcon />}
                  onClick={() => onNavigate?.("indicators")}
                >
                  Indicadores
                </Button>
              </Stack>
            ) : null}
          </Stack>
        </Card>

        {error ? <Alert severity="error">{error}</Alert> : null}

        {loading ? (
          <Stack sx={{ py: 6, alignItems: "center" }}>
            <CircularProgress aria-label="Cargando dashboard" />
          </Stack>
        ) : (
          <>
            <Box>
              <Typography
                variant="overline"
                color="text.secondary"
                sx={{
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  mb: 1.25,
                  display: "block",
                }}
              >
                Resumen de flota y carga
              </Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <MetricCard
                    icon={<AssignmentRoundedIcon />}
                    accent="primary"
                    title="Pedidos"
                    value={snapshot?.orders ?? 0}
                    detail="Total registrados en el sistema"
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <MetricCard
                    icon={<LocalShippingRoundedIcon />}
                    accent="success"
                    title="Vehículos"
                    value={snapshot?.vehicles ?? 0}
                    detail="Unidades de flota registradas"
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <MetricCard
                    icon={<RouteRoundedIcon />}
                    accent="info"
                    title="Rutas"
                    value={snapshot?.routes ?? 0}
                    detail="Planificadas y en seguimiento"
                  />
                </Grid>
              </Grid>
            </Box>

            {indicators?.hasData === false ? (
              <Alert severity="warning">{indicators.message}</Alert>
            ) : null}

            {hasIndicators ? (
              <Box>
                <Typography
                  variant="overline"
                  color="text.secondary"
                  sx={{
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    mb: 1.25,
                    display: "block",
                  }}
                >
                  Sostenibilidad y nivel de servicio (7 días)
                </Typography>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <MetricCard
                      icon={<Co2RoundedIcon />}
                      accent="success"
                      title="CO₂ (7 días)"
                      value={`${indicators.co2.emissionsKgCo2} kg`}
                      detail={`${indicators.routeCount} rutas · ${indicators.orderCount} pedidos`}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <MetricCard
                      icon={<RouteRoundedIcon />}
                      accent="primary"
                      title="Ahorro distancia"
                      value={
                        indicators.distance.savedPercent == null
                          ? "N/D"
                          : `${indicators.distance.savedPercent} %`
                      }
                      progress={
                        indicators.distance.savedPercent == null
                          ? undefined
                          : Number(indicators.distance.savedPercent)
                      }
                      detail={
                        indicators.distance.savedKm == null
                          ? "Sin línea base en el periodo"
                          : `${indicators.distance.savedKm} km ahorrados`
                      }
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <MetricCard
                      icon={<VerifiedRoundedIcon />}
                      accent="info"
                      title="Nivel de servicio"
                      value={
                        indicators.serviceLevel.percent == null
                          ? "N/D"
                          : `${indicators.serviceLevel.percent} %`
                      }
                      progress={
                        indicators.serviceLevel.percent == null
                          ? undefined
                          : Number(indicators.serviceLevel.percent)
                      }
                      detail={`${indicators.serviceLevel.completedOrders} de ${indicators.serviceLevel.totalOrders} pedidos`}
                    />
                  </Grid>
                </Grid>
              </Box>
            ) : null}

            {canSeeOps ? (
              <Box>
                <Typography
                  variant="overline"
                  color="text.secondary"
                  sx={{
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    mb: 1.25,
                    display: "block",
                  }}
                >
                  Accesos rápidos
                </Typography>
                <Grid container spacing={2}>
                  {[
                    {
                      id: "orders",
                      title: "Gestión de pedidos",
                      desc: "Registrar entregas, prioridades y ubicación en el mapa.",
                      icon: AssignmentRoundedIcon,
                    },
                    {
                      id: "routes",
                      title: "Planificación de rutas",
                      desc: "Asignar flota y optimizar secuencias viales reales.",
                      icon: RouteRoundedIcon,
                    },
                    {
                      id: "indicators",
                      title: "Reportes e indicadores",
                      desc: "Consultar emisiones CO₂, ahorros y exportar PDF/CSV.",
                      icon: InsightsRoundedIcon,
                    },
                  ].map(({ id, title, desc, icon: Icon }) => (
                    <Grid key={id} size={{ xs: 12, md: 4 }}>
                      <Card
                        onClick={() => onNavigate?.(id)}
                        sx={(theme) => ({
                          cursor: "pointer",
                          height: "100%",
                          "&:hover": {
                            borderColor: theme.palette.primary.main,
                            transform: "translateY(-2px)",
                          },
                        })}
                      >
                        <CardContent>
                          <Stack
                            direction="row"
                            spacing={1.5}
                            sx={{
                              alignItems: "center",
                              justifyContent: "space-between",
                            }}
                          >
                            <Stack
                              direction="row"
                              spacing={1.5}
                              sx={{ alignItems: "center" }}
                            >
                              <Box
                                sx={(theme) => ({
                                  width: 38,
                                  height: 38,
                                  borderRadius: 2,
                                  display: "grid",
                                  placeItems: "center",
                                  bgcolor: alpha(
                                    theme.palette.primary.main,
                                    0.1,
                                  ),
                                  color: "primary.main",
                                })}
                              >
                                <Icon fontSize="small" />
                              </Box>
                              <Box>
                                <Typography
                                  variant="subtitle2"
                                  fontWeight={700}
                                >
                                  {title}
                                </Typography>
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                >
                                  {desc}
                                </Typography>
                              </Box>
                            </Stack>
                            <ArrowForwardRoundedIcon
                              fontSize="small"
                              color="action"
                            />
                          </Stack>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            ) : null}
          </>
        )}
      </Stack>
    </Box>
  );
}

OverviewPage.propTypes = {
  onNavigate: PropTypes.func,
};
