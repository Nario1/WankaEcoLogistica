import { useCallback, useEffect, useMemo, useState } from "react";
import Alert from "@mui/material/Alert";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import CalendarTodayRoundedIcon from "@mui/icons-material/CalendarTodayRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import DirectionsCarFilledRoundedIcon from "@mui/icons-material/DirectionsCarFilledRounded";
import HourglassTopRoundedIcon from "@mui/icons-material/HourglassTopRounded";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import MapRoundedIcon from "@mui/icons-material/MapRounded";
import PeopleRoundedIcon from "@mui/icons-material/PeopleRounded";
import PersonAddRoundedIcon from "@mui/icons-material/PersonAddRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import RouteRoundedIcon from "@mui/icons-material/RouteRounded";
import PropTypes from "prop-types";
import { cachedApiGet } from "../../api/client";
import { invalidateResourceCache } from "../../api/resourceCache";
import { useAuth } from "../../auth/AuthContext";
import { formatDateTime, formatTime } from "../../utils/format";
import MetricCard from "../shared/MetricCard";
import { DashboardSkeleton } from "../shared/LoadingSkeletons";
import StateNotice from "../shared/StateNotice";
import { classifyApiError, useNotify } from "../shared/notificationContext";
import NotificationBell from "../../dashboard/components/NotificationBell";

function defaultRange() {
  const to = new Date();
  const from = new Date(to.getTime() - 6 * 24 * 60 * 60 * 1000);
  const asInput = (date) => date.toISOString().slice(0, 10);
  return { from: asInput(from), to: asInput(to) };
}

function unwrapItems(payload) {
  if (Array.isArray(payload)) return payload;
  return payload?.items ?? [];
}

function totalOf(payload) {
  if (Array.isArray(payload)) return payload.length;
  return payload?.pagination?.total ?? payload?.items?.length ?? 0;
}

function formatTodayLabel() {
  return new Intl.DateTimeFormat("es-PE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

const ORDER_STATUS = {
  PENDING: { label: "Pendiente", color: "warning" },
  PLANNED: { label: "Planificado", color: "info" },
  CANCELLED: { label: "Cancelado", color: "error" },
};

const ROUTE_STATUS = {
  PLANNED: { label: "Planificada", color: "info" },
  IN_PROGRESS: { label: "En curso", color: "warning" },
  COMPLETED: { label: "Completada", color: "success" },
  CANCELLED: { label: "Cancelada", color: "error" },
};

function StatusBar({ label, value, total, color = "primary" }) {
  const percent = total > 0 ? Math.round((value / total) * 100) : 0;
  return (
    <Box>
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center", mb: 0.5 }}
      >
        <Typography variant="body2" fontWeight={500}>
          {label}
        </Typography>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ fontVariantNumeric: "tabular-nums", fontWeight: 600 }}
        >
          {value} / {total} ({percent}%)
        </Typography>
      </Stack>
      <LinearProgress
        variant="determinate"
        color={color}
        value={percent}
        sx={{ height: 7 }}
      />
    </Box>
  );
}

StatusBar.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  color: PropTypes.string,
};

export default function OverviewPage({ onNavigate }) {
  const { session, logout } = useAuth();
  const notify = useNotify();
  const range = useMemo(() => defaultRange(), []);
  const todayLabel = useMemo(() => formatTodayLabel(), []);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [errorKind, setErrorKind] = useState("none");
  const [snapshot, setSnapshot] = useState(null);
  const [activityTab, setActivityTab] = useState("orders");

  const role = session.user.role;
  const isDriver = role === "DRIVER";
  const isAdmin = role === "ADMIN";
  const canPlan = role === "ADMIN" || role === "OPERATOR";
  const canSeeOps = ["ADMIN", "OPERATOR", "AUDITOR"].includes(role);

  const loadSnapshot = useCallback(
    async ({ force = false } = {}) => {
      if (isDriver) {
        setLoading(false);
        return;
      }
      if (force) {
        setRefreshing(true);
        invalidateResourceCache(undefined, session.token);
      } else {
        setLoading(true);
      }
      setError("");
      setErrorKind("none");

      const listQuery = "page=1&limit=50";
      const indicatorsQuery = new globalThis.URLSearchParams({
        from: `${range.from}T00:00:00.000Z`,
        to: `${range.to}T23:59:59.999Z`,
      });

      try {
        const requests = [
          cachedApiGet(`/orders?${listQuery}`, { token: session.token, force }),
          cachedApiGet(`/vehicles?${listQuery}`, {
            token: session.token,
            force,
          }),
          cachedApiGet(`/indicators?${indicatorsQuery}`, {
            token: session.token,
            force,
          }),
          canPlan
            ? cachedApiGet(`/drivers?${listQuery}`, {
                token: session.token,
                force,
              })
            : Promise.resolve(null),
          canPlan
            ? cachedApiGet(`/routes?${listQuery}`, {
                token: session.token,
                force,
              })
            : Promise.resolve(null),
        ];

        const [orders, vehicles, indicators, drivers, routes] =
          await Promise.all(requests);

        setSnapshot({
          orders,
          vehicles,
          indicators,
          drivers,
          routes,
        });

        if (force) {
          notify.success("Información operativa actualizada");
        }
      } catch (requestError) {
        const classified = classifyApiError(requestError);
        if (requestError.status === 401) {
          notify.warning(classified.message);
          logout();
          return;
        }
        setError(classified.message);
        setErrorKind(classified.kind);
        notify.error(classified.message);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [canPlan, isDriver, logout, notify, range.from, range.to, session.token],
  );

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (active) loadSnapshot({ force: false });
    });
    return () => {
      active = false;
    };
  }, [loadSnapshot]);

  if (isDriver) {
    return (
      <Box sx={{ width: "100%", maxWidth: 1600 }}>
        <Card
          sx={(theme) => ({
            p: { xs: 3, sm: 4 },
            background: `linear-gradient(135deg, ${alpha(
              theme.palette.primary.main,
              0.1,
            )} 0%, ${alpha(theme.palette.info.main, 0.06)} 100%)`,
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
                  width: 54,
                  height: 54,
                  borderRadius: 3,
                  display: "grid",
                  placeItems: "center",
                  bgcolor: "primary.main",
                  color: "#FFFFFF",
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
                <Typography
                  component="h2"
                  variant="overline"
                  color="primary.main"
                  sx={{ fontWeight: 700, letterSpacing: "0.08em" }}
                >
                  Dashboard operativo · Campo
                </Typography>
                <Typography component="h1" variant="h4" fontWeight={800}>
                  ¡Hola, {session.user.name}!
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

  if (loading && !snapshot) {
    return <DashboardSkeleton />;
  }

  const orderItems = unwrapItems(snapshot?.orders);
  const vehicleItems = unwrapItems(snapshot?.vehicles);
  const driverItems = unwrapItems(snapshot?.drivers);
  const routeItems = unwrapItems(snapshot?.routes);
  const indicators = snapshot?.indicators;

  const totalOrders = totalOf(snapshot?.orders);
  const pendingOrders = orderItems.filter((o) => o.status === "PENDING").length;
  const plannedOrders = orderItems.filter((o) => o.status === "PLANNED").length;
  const cancelledOrders = orderItems.filter(
    (o) => o.status === "CANCELLED",
  ).length;

  const totalVehicles = totalOf(snapshot?.vehicles);
  const availableVehicles = vehicleItems.filter(
    (v) => v.status === "ACTIVE",
  ).length;
  const outVehicles = vehicleItems.filter((v) => v.status !== "ACTIVE").length;

  const totalDrivers = totalOf(snapshot?.drivers);
  const activeDrivers = driverItems.filter((d) => d.status === "ACTIVE").length;
  const inactiveDrivers = driverItems.filter(
    (d) => d.status !== "ACTIVE",
  ).length;

  const totalRoutes = totalOf(snapshot?.routes);
  const plannedRoutes = routeItems.filter((r) => r.status === "PLANNED").length;
  const inProgressRoutes = routeItems.filter(
    (r) => r.status === "IN_PROGRESS",
  ).length;
  const completedRoutes = routeItems.filter(
    (r) => r.status === "COMPLETED",
  ).length;

  const completedDeliveries = indicators?.hasData
    ? (indicators.serviceLevel?.completedOrders ?? 0)
    : 0;
  const servicePercent = indicators?.hasData
    ? indicators.serviceLevel?.percent
    : null;
  const savedPercent = indicators?.hasData
    ? indicators.distance?.savedPercent
    : null;

  const quickActions = [
    {
      id: "orders",
      title: "+ Registrar pedido",
      description: "Crear una nueva orden de entrega con ubicación en mapa.",
      icon: AddCircleOutlineRoundedIcon,
      accent: "#16A36A",
      allowed: canPlan,
      onClick: () => onNavigate?.("orders", { create: true }),
    },
    {
      id: "vehicles",
      title: "+ Agregar vehículo",
      description: "Registrar unidad, capacidad en kg y factor de emisión.",
      icon: DirectionsCarFilledRoundedIcon,
      accent: "#2675B8",
      allowed: isAdmin,
      onClick: () => onNavigate?.("vehicles", { create: true }),
    },
    {
      id: "drivers",
      title: "+ Registrar conductor",
      description: "Habilitar conductor para asignación de rutas.",
      icon: PersonAddRoundedIcon,
      accent: "#087443",
      allowed: isAdmin,
      onClick: () => onNavigate?.("drivers", { create: true }),
    },
    {
      id: "routes",
      title: "+ Planificar rutas",
      description: "Asignar flota y optimizar secuencias por calles reales.",
      icon: RouteRoundedIcon,
      accent: "#142D45",
      allowed: canPlan,
      onClick: () => onNavigate?.("routes", { create: true }),
    },
  ];

  const sampleNote = (total, loaded) =>
    total > loaded ? `Muestra reciente (${loaded} de ${total})` : null;

  return (
    <Box sx={{ width: "100%", maxWidth: 1600 }}>
      <Stack spacing={3}>
        {/* Encabezado Centro de operaciones */}
        <Card
          sx={(theme) => ({
            p: { xs: 2.5, sm: 3.5 },
            position: "relative",
            overflow: "hidden",
            background: `linear-gradient(135deg, ${alpha(
              theme.palette.primary.main,
              0.1,
            )} 0%, ${alpha(theme.palette.secondary.main, 0.06)} 60%, transparent 100%)`,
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
                useFlexGap
                sx={{ alignItems: "center", mb: 1, flexWrap: "wrap" }}
              >
                <Chip
                  icon={<CalendarTodayRoundedIcon />}
                  label={todayLabel}
                  color="primary"
                />
                <Typography
                  component="h2"
                  variant="overline"
                  color="text.secondary"
                  sx={{ fontWeight: 700, letterSpacing: "0.08em" }}
                >
                  Dashboard operativo
                </Typography>
              </Stack>
              <Typography component="h1" variant="h4" fontWeight={800}>
                Centro de operaciones
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                Bienvenido, <strong>{session.user.name}</strong>. Gestiona y
                supervisa las operaciones logísticas de WankaEcoLogística.
              </Typography>
            </Box>

            <Stack
              direction="row"
              spacing={1.25}
              sx={{ alignItems: "center", flexShrink: 0 }}
            >
              <Button
                variant="outlined"
                startIcon={<RefreshRoundedIcon />}
                disabled={refreshing}
                onClick={() => loadSnapshot({ force: true })}
              >
                {refreshing ? "Actualizando…" : "Actualizar"}
              </Button>
              <NotificationBell />
            </Stack>
          </Stack>
        </Card>

        {error && (
          <StateNotice
            kind={
              errorKind === "network"
                ? "network"
                : errorKind === "server"
                  ? "server"
                  : "error"
            }
            message={error}
            onRetry={() => loadSnapshot({ force: true })}
          />
        )}

        {/* 6 Indicadores KPI reales */}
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
            Indicadores clave en tiempo real
          </Typography>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
              <MetricCard
                icon={<AssignmentRoundedIcon />}
                accent="primary"
                title="Total de pedidos"
                value={totalOrders}
                detail="Pedidos registrados en el sistema"
                delay={0}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
              <MetricCard
                icon={<HourglassTopRoundedIcon />}
                accent="warning"
                title="Pedidos pendientes"
                value={pendingOrders}
                detail={
                  sampleNote(totalOrders, orderItems.length) ??
                  "Pendientes de asignar a ruta"
                }
                delay={40}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
              <MetricCard
                icon={<LocalShippingRoundedIcon />}
                accent="success"
                title="Vehículos disponibles"
                value={availableVehicles}
                detail={`${totalVehicles} unidades registradas en flota`}
                delay={80}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
              <MetricCard
                icon={<PeopleRoundedIcon />}
                accent="info"
                title="Conductores activos"
                value={canPlan ? activeDrivers : "N/D"}
                detail={
                  canPlan
                    ? `${totalDrivers} conductores registrados`
                    : "Disponible para rol operador o administrador"
                }
                delay={120}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
              <MetricCard
                icon={<RouteRoundedIcon />}
                accent="secondary"
                title="Rutas planificadas"
                value={canPlan ? plannedRoutes : (indicators?.routeCount ?? 0)}
                trendLabel={
                  savedPercent != null
                    ? `${savedPercent}% ahorro de distancia (7d)`
                    : undefined
                }
                trendColor="primary"
                detail={
                  canPlan
                    ? `${totalRoutes} rutas totales en agenda`
                    : "Rutas registradas en los últimos 7 días"
                }
                delay={160}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
              <MetricCard
                icon={<CheckCircleRoundedIcon />}
                accent="success"
                title="Entregas completadas"
                value={completedDeliveries}
                trendLabel={
                  servicePercent != null
                    ? `${servicePercent}% nivel de servicio`
                    : undefined
                }
                trendColor="info"
                progress={
                  servicePercent != null ? Number(servicePercent) : undefined
                }
                detail={
                  indicators?.hasData
                    ? `${indicators.serviceLevel?.totalOrders ?? 0} pedidos evaluados (7 días)`
                    : "Sin operaciones cerradas en los últimos 7 días"
                }
                delay={200}
              />
            </Grid>
          </Grid>
        </Box>

        {indicators?.hasData === false ? (
          <Alert severity="info">{indicators.message}</Alert>
        ) : null}

        {/* Operaciones rápidas */}
        {canSeeOps && (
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
              Operaciones rápidas
            </Typography>
            <Grid container spacing={2}>
              {quickActions.map(
                ({
                  id,
                  title,
                  description,
                  icon: Icon,
                  accent,
                  allowed,
                  onClick,
                }) => (
                  <Grid key={id} size={{ xs: 12, sm: 6, lg: 3 }}>
                    <Card
                      component="button"
                      type="button"
                      disabled={!allowed}
                      onClick={allowed ? onClick : undefined}
                      sx={(theme) => ({
                        width: "100%",
                        textAlign: "left",
                        height: "100%",
                        cursor: allowed ? "pointer" : "not-allowed",
                        opacity: allowed ? 1 : 0.6,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        p: 2.5,
                        transition:
                          "transform 160ms ease, box-shadow 180ms ease, border-color 180ms ease",
                        "&:hover": allowed
                          ? {
                              transform: "translateY(-3px)",
                              borderColor: accent,
                              boxShadow: `0 14px 28px -14px ${alpha(accent, 0.4)}`,
                            }
                          : undefined,
                        "&:active": allowed
                          ? {
                              transform: "scale(0.985)",
                            }
                          : undefined,
                        "&:focus-visible": {
                          outline: `3px solid ${alpha(theme.palette.primary.main, 0.4)}`,
                          outlineOffset: "2px",
                        },
                      })}
                    >
                      <Stack spacing={1.5} sx={{ width: "100%" }}>
                        <Stack
                          direction="row"
                          sx={{
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <Box
                            sx={{
                              width: 48,
                              height: 48,
                              borderRadius: 2.5,
                              display: "grid",
                              placeItems: "center",
                              bgcolor: alpha(accent, 0.12),
                              color: accent,
                            }}
                          >
                            <Icon fontSize="medium" />
                          </Box>
                          {!allowed && <Chip size="small" label="Solo Admin" />}
                        </Stack>
                        <Box>
                          <Typography variant="subtitle1" fontWeight={700}>
                            {title}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 0.5 }}
                          >
                            {description}
                          </Typography>
                        </Box>
                      </Stack>
                    </Card>
                  </Grid>
                ),
              )}
            </Grid>
          </Box>
        )}

        {/* Actividad reciente + Estado operativo */}
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, lg: 7 }}>
            <Card sx={{ height: "100%", p: { xs: 2, sm: 2.5 } }}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                sx={{
                  justifyContent: "space-between",
                  alignItems: { sm: "center" },
                  mb: 1.5,
                }}
              >
                <Typography variant="h6" fontWeight={700}>
                  Actividad reciente
                </Typography>
                <Tabs
                  value={activityTab}
                  onChange={(_e, next) => setActivityTab(next)}
                  aria-label="Categorías de actividad reciente"
                >
                  <Tab value="orders" label="Pedidos" />
                  {canPlan && <Tab value="routes" label="Rutas" />}
                  <Tab value="fleet" label="Flota" />
                </Tabs>
              </Stack>

              <Divider sx={{ mb: 2 }} />

              {activityTab === "orders" && (
                <Stack spacing={1.25}>
                  {!orderItems.length ? (
                    <StateNotice
                      kind="empty"
                      message="Aún no hay pedidos registrados."
                      actionLabel={canPlan ? "Registrar pedido" : undefined}
                      onAction={
                        canPlan
                          ? () => onNavigate?.("orders", { create: true })
                          : undefined
                      }
                    />
                  ) : (
                    orderItems.slice(0, 5).map((order) => {
                      const statusCfg = ORDER_STATUS[order.status] ?? {
                        label: order.status,
                        color: "default",
                      };
                      return (
                        <Stack
                          key={order.id}
                          direction="row"
                          spacing={1.5}
                          sx={{
                            p: 1.5,
                            borderRadius: 2.5,
                            border: "1px solid",
                            borderColor: "divider",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Box sx={{ minWidth: 0 }}>
                            <Typography variant="body2" fontWeight={600} noWrap>
                              {order.productName}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              noWrap
                              sx={{ display: "block" }}
                            >
                              {order.address} · {order.weightKg} kg ·{" "}
                              {formatTime(order.windowStart)}–
                              {formatTime(order.windowEnd)}
                            </Typography>
                          </Box>
                          <Stack
                            direction="row"
                            spacing={0.75}
                            sx={{ flexShrink: 0, alignItems: "center" }}
                          >
                            {order.priority === "HIGH" && (
                              <Chip size="small" color="warning" label="Alta" />
                            )}
                            <Chip
                              size="small"
                              color={statusCfg.color}
                              label={statusCfg.label}
                            />
                          </Stack>
                        </Stack>
                      );
                    })
                  )}
                  <Box sx={{ pt: 0.5, textAlign: "right" }}>
                    <Button
                      size="small"
                      endIcon={<ArrowForwardRoundedIcon />}
                      onClick={() => onNavigate?.("orders")}
                    >
                      Ver todos los pedidos
                    </Button>
                  </Box>
                </Stack>
              )}

              {activityTab === "routes" && canPlan && (
                <Stack spacing={1.25}>
                  {!routeItems.length ? (
                    <StateNotice
                      kind="empty"
                      message="No hay rutas registradas todavía."
                      actionLabel="Planificar ruta"
                      onAction={() => onNavigate?.("routes", { create: true })}
                    />
                  ) : (
                    routeItems.slice(0, 5).map((route) => {
                      const statusCfg = ROUTE_STATUS[route.status] ?? {
                        label: route.status,
                        color: "default",
                      };
                      return (
                        <Stack
                          key={route.id}
                          direction="row"
                          spacing={1.5}
                          sx={{
                            p: 1.5,
                            borderRadius: 2.5,
                            border: "1px solid",
                            borderColor: "divider",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <Box sx={{ minWidth: 0 }}>
                            <Typography variant="body2" fontWeight={600} noWrap>
                              {route.vehiclePlate} ·{" "}
                              {route.driverName ?? "Sin conductor"}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              noWrap
                              sx={{ display: "block" }}
                            >
                              {formatDateTime(route.startsAt)}
                              {route.optimized
                                ? ` · ${route.distanceKm ?? 0} km`
                                : ""}
                            </Typography>
                          </Box>
                          <Chip
                            size="small"
                            color={statusCfg.color}
                            label={statusCfg.label}
                          />
                        </Stack>
                      );
                    })
                  )}
                  <Box sx={{ pt: 0.5, textAlign: "right" }}>
                    <Button
                      size="small"
                      endIcon={<ArrowForwardRoundedIcon />}
                      onClick={() => onNavigate?.("routes")}
                    >
                      Ir a Planificación de rutas
                    </Button>
                  </Box>
                </Stack>
              )}

              {activityTab === "fleet" && (
                <Stack spacing={1.25}>
                  {vehicleItems.slice(0, 3).map((vehicle) => (
                    <Stack
                      key={vehicle.id}
                      direction="row"
                      spacing={1.5}
                      sx={{
                        p: 1.5,
                        borderRadius: 2.5,
                        border: "1px solid",
                        borderColor: "divider",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="body2" fontWeight={700}>
                          Vehículo {vehicle.plate}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Capacidad {vehicle.capacityKg} kg · Consumo{" "}
                          {vehicle.consumptionPerKm} L/km
                        </Typography>
                      </Box>
                      <Chip
                        size="small"
                        color={
                          vehicle.status === "ACTIVE" ? "success" : "default"
                        }
                        label={
                          vehicle.status === "ACTIVE"
                            ? "Disponible"
                            : "Fuera de servicio"
                        }
                      />
                    </Stack>
                  ))}
                  {canPlan &&
                    driverItems.slice(0, 2).map((driver) => (
                      <Stack
                        key={driver.id}
                        direction="row"
                        spacing={1.5}
                        sx={{
                          p: 1.5,
                          borderRadius: 2.5,
                          border: "1px solid",
                          borderColor: "divider",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <Stack
                          direction="row"
                          spacing={1.25}
                          sx={{ alignItems: "center", minWidth: 0 }}
                        >
                          <Avatar
                            sx={{
                              width: 30,
                              height: 30,
                              fontSize: 11,
                              fontWeight: 700,
                              bgcolor: "primary.main",
                            }}
                          >
                            {driver.name.slice(0, 2).toUpperCase()}
                          </Avatar>
                          <Box sx={{ minWidth: 0 }}>
                            <Typography variant="body2" fontWeight={600} noWrap>
                              {driver.name}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              noWrap
                              sx={{ display: "block" }}
                            >
                              {driver.email}
                            </Typography>
                          </Box>
                        </Stack>
                        <Chip
                          size="small"
                          color={
                            driver.status === "ACTIVE" ? "success" : "default"
                          }
                          label={
                            driver.status === "ACTIVE" ? "Activo" : "Inactivo"
                          }
                        />
                      </Stack>
                    ))}
                </Stack>
              )}
            </Card>
          </Grid>

          <Grid size={{ xs: 12, lg: 5 }}>
            <Card sx={{ height: "100%", p: { xs: 2, sm: 2.5 } }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 0.5 }}>
                  Estado operativo
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2.5 }}
                >
                  Distribución actual de pedidos, flota, conductores y rutas.
                </Typography>

                <Stack spacing={2.25}>
                  <StatusBar
                    label="Pedidos pendientes"
                    value={pendingOrders}
                    total={orderItems.length}
                    color="warning"
                  />
                  <StatusBar
                    label="Pedidos planificados"
                    value={plannedOrders}
                    total={orderItems.length}
                    color="info"
                  />
                  <StatusBar
                    label="Entregas completadas (7 días)"
                    value={completedDeliveries}
                    total={indicators?.serviceLevel?.totalOrders ?? 0}
                    color="success"
                  />
                  <Divider />
                  <StatusBar
                    label="Vehículos disponibles"
                    value={availableVehicles}
                    total={vehicleItems.length}
                    color="success"
                  />
                  {canPlan && (
                    <StatusBar
                      label="Conductores activos"
                      value={activeDrivers}
                      total={driverItems.length}
                      color="primary"
                    />
                  )}
                </Stack>

                <Stack
                  direction="row"
                  spacing={1}
                  useFlexGap
                  sx={{ mt: 2.5, flexWrap: "wrap" }}
                >
                  <Chip
                    size="small"
                    color="error"
                    label={`${cancelledOrders} pedidos cancelados`}
                  />
                  <Chip
                    size="small"
                    color="default"
                    label={`${outVehicles} vehículos fuera de servicio`}
                  />
                  {canPlan && (
                    <>
                      <Chip
                        size="small"
                        color="default"
                        label={`${inactiveDrivers} conductores inactivos`}
                      />
                      <Chip
                        size="small"
                        color="info"
                        label={`${inProgressRoutes} rutas en curso · ${completedRoutes} completadas`}
                      />
                    </>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Stack>
    </Box>
  );
}

OverviewPage.propTypes = {
  onNavigate: PropTypes.func,
};
