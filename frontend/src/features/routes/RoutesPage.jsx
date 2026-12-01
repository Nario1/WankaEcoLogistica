import { useCallback, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import Chip from "@mui/material/Chip";
import FormControl from "@mui/material/FormControl";
import Grid from "@mui/material/Grid";
import InputAdornment from "@mui/material/InputAdornment";
import InputLabel from "@mui/material/InputLabel";
import ListItemText from "@mui/material/ListItemText";
import ListSubheader from "@mui/material/ListSubheader";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import RouteRoundedIcon from "@mui/icons-material/RouteRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

import { apiRequest, cachedApiGet, formatApiError } from "../../api/client";
import { invalidateResourceCache } from "../../api/resourceCache";
import { useAuth } from "../../auth/AuthContext";

import ConfirmDialog from "../shared/ConfirmDialog";
import DateTime12Field from "../shared/DateTime12Field";
import FormDialog from "../shared/FormDialog";
import MetricCard from "../shared/MetricCard";
import ResourcePage from "../shared/ResourcePage";
import RowMenu from "../shared/RowMenu";
import StateNotice from "../shared/StateNotice";
import { classifyApiError, useNotify } from "../shared/notificationContext";
import { useApiResource } from "../shared/useApiResource";

import RouteMap from "./RouteMap";
import { formatDateTime, formatTime } from "../../utils/format";

const ROUTE_STATUS = {
  PLANNED: { label: "Planificada", color: "info" },
  IN_PROGRESS: { label: "En curso", color: "warning" },
  COMPLETED: { label: "Completada", color: "success" },
  CANCELLED: { label: "Cancelada", color: "error" },
};

function DateTimeCell({ value }) {
  const [date, time = ""] = formatDateTime(value)
    .replace(/:\d{2}(?=\s?[AP]M)/, "")
    .split(", ");

  return (
    <TableCell>
      <Box sx={{ whiteSpace: "nowrap", lineHeight: 1.3 }}>{date}</Box>
      <Box
        sx={{
          whiteSpace: "nowrap",
          lineHeight: 1.3,
          color: "text.secondary",
          fontSize: "0.75rem",
        }}
      >
        {time}
      </Box>
    </TableCell>
  );
}

DateTimeCell.propTypes = {
  value: PropTypes.string.isRequired,
};

function OrderPicker({
  labelId,
  label,
  orders,
  selectedIds,
  onChange,
  showPriority = false,
}) {
  const [open, setOpen] = useState(false);
  const count = selectedIds.length;

  return (
    <FormControl required fullWidth>
      <InputLabel id={labelId}>{label}</InputLabel>
      <Select
        labelId={labelId}
        label={label}
        multiple
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        value={selectedIds}
        onChange={(event) => onChange(event.target.value)}
        renderValue={() =>
          count
            ? `${count} pedido${count === 1 ? "" : "s"} seleccionado${count === 1 ? "" : "s"}`
            : ""
        }
        MenuProps={{
          slotProps: {
            paper: {
              sx: {
                maxHeight: 420,
              },
            },
          },
        }}
      >
        {orders.map((order) => (
          <MenuItem key={order.id} value={order.id}>
            <Checkbox checked={selectedIds.includes(order.id)} />
            <ListItemText
              primary={`${showPriority && order.priority === "HIGH" ? "Alta · " : ""}${order.productName}`}
              secondary={`${order.address} · ${order.weightKg} kg · ${formatTime(order.windowStart)}-${formatTime(order.windowEnd)}`}
            />
          </MenuItem>
        ))}

        <ListSubheader
          component="div"
          disableSticky
          sx={{
            position: "sticky",
            bottom: 0,
            top: "auto",
            zIndex: 1,
            bgcolor: "background.paper",
            borderTop: 1,
            borderColor: "divider",
            lineHeight: "normal",
            py: 1,
          }}
        >
          <Button
            fullWidth
            variant="contained"
            onMouseDown={(event) => {
              event.preventDefault();
              event.stopPropagation();
              setOpen(false);
            }}
          >
            Continuar
          </Button>
        </ListSubheader>
      </Select>
    </FormControl>
  );
}

OrderPicker.propTypes = {
  labelId: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  orders: PropTypes.array.isRequired,
  selectedIds: PropTypes.array.isRequired,
  onChange: PropTypes.func.isRequired,
  showPriority: PropTypes.bool,
};

function toLocalDateTimeInput(value) {
  const date = new Date(value);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 16);
}

function todayAt(hour) {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return `${local.toISOString().slice(0, 10)}T${String(hour).padStart(2, "0")}:00`;
}

function suggestSchedule(selectedOrders) {
  if (!selectedOrders.length) {
    return {
      startsAt: todayAt(8),
      endsAt: todayAt(16),
    };
  }

  const toMinutes = (value) => {
    const [hour, minute] = value.split(":").map(Number);
    return hour * 60 + minute;
  };

  const earliest = Math.min(
    ...selectedOrders.map((order) => toMinutes(order.windowStart)),
  );
  const latest = Math.max(
    ...selectedOrders.map((order) => toMinutes(order.windowEnd)),
  );

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const planningDate = new Date(now);
  if (currentMinutes >= earliest) {
    planningDate.setDate(planningDate.getDate() + 1);
  }

  const localDate = new Date(
    planningDate.getTime() - planningDate.getTimezoneOffset() * 60_000,
  )
    .toISOString()
    .slice(0, 10);

  const format = (minutes) =>
    `${localDate}T${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

  const end = Math.min(latest, earliest + 8 * 60);

  return {
    startsAt: format(earliest),
    endsAt: format(Math.max(earliest + 1, end)),
  };
}

export default function RoutesPage({ autoCreate = false, onIntentHandled }) {
  const { session, logout } = useAuth();
  const notify = useNotify();

  const resource = useApiResource("/routes");

  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [orders, setOrders] = useState([]);

  const [selectedOrderIds, setSelectedOrderIds] = useState([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState("");
  const [suggestedSchedule, setSuggestedSchedule] = useState(() =>
    suggestSchedule([]),
  );

  const [optionsError, setOptionsError] = useState("");
  const [dialog, setDialog] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [mappedRoute, setMappedRoute] = useState(null);
  const [stops, setStops] = useState([]);
  const [navigation, setNavigation] = useState(null);
  const [mapLoading, setMapLoading] = useState(false);

  const [pendingRemoval, setPendingRemoval] = useState(null);
  const [removing, setRemoving] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const openNewRouteDialog = useCallback(() => {
    setSelectedOrderIds([]);
    setSelectedVehicleId("");
    setSuggestedSchedule(suggestSchedule([]));
    setOptionsError("");
    setDialog({ type: "route" });
  }, []);

  useEffect(() => {
    if (!autoCreate) return;
    Promise.resolve().then(() => {
      openNewRouteDialog();
      onIntentHandled?.();
    });
  }, [autoCreate, onIntentHandled, openNewRouteDialog]);

  useEffect(() => {
    const pageQuery = "page=1&limit=50";
    const unwrap = (payload) =>
      Array.isArray(payload) ? payload : (payload?.items ?? []);
    Promise.all([
      cachedApiGet(`/vehicles?${pageQuery}`, { token: session.token }),
      cachedApiGet(`/drivers?${pageQuery}`, { token: session.token }),
      cachedApiGet(`/orders?${pageQuery}`, { token: session.token }),
    ])
      .then(([vehicleData, driverData, orderData]) => {
        setVehicles(
          unwrap(vehicleData).filter((vehicle) => vehicle.status === "ACTIVE"),
        );
        setDrivers(
          unwrap(driverData).filter((driver) => driver.status === "ACTIVE"),
        );
        setOrders(
          unwrap(orderData).filter((order) => order.status === "PENDING"),
        );
      })
      .catch((error) => {
        if (error.status === 401) {
          return logout();
        }
        setOptionsError(formatApiError(error));
        return undefined;
      });
  }, [logout, session.token]);

  async function submitResource(method, path, body, successMessage) {
    setSubmitting(true);
    try {
      await resource.mutate(method, path, body, successMessage);
      setDialog(null);
    } finally {
      setSubmitting(false);
    }
  }

  async function createRoute(event) {
    event.preventDefault();

    if (!selectedOrderIds.length || !selectedVehicleId) {
      const msg = "Seleccione pedidos y una unidad que cumpla las condiciones.";
      setOptionsError(msg);
      notify.warning(msg);
      return;
    }

    const values = Object.fromEntries(new FormData(event.currentTarget));
    const startsAt = new Date(values.startsAt).toISOString();
    const endsAt = new Date(values.endsAt).toISOString();

    setSubmitting(true);
    setOptionsError("");

    try {
      const route = await apiRequest("/routes", {
        token: session.token,
        method: "POST",
        body: JSON.stringify({
          vehicleId: selectedVehicleId,
          startsAt,
          endsAt,
        }),
      });

      await apiRequest(`/routes/${route.id}/driver`, {
        token: session.token,
        method: "PUT",
        body: JSON.stringify({
          driverId: values.driverId,
        }),
      });

      const optimized = await apiRequest("/optimizations", {
        token: session.token,
        method: "POST",
        body: JSON.stringify({
          routeId: route.id,
          vehicleId: selectedVehicleId,
          orderIds: selectedOrderIds,
          startsAt,
        }),
      });

      setOrders((current) =>
        current.filter((order) => !selectedOrderIds.includes(order.id)),
      );
      invalidateResourceCache("/orders", session.token);
      invalidateResourceCache("/routes", session.token);
      invalidateResourceCache("/indicators", session.token);

      setDialog(null);
      notify.success("Ruta creada y optimizada correctamente");

      await resource.load();
      await showRoute({
        ...optimized,
        optimized: true,
        vehiclePlate:
          vehicles.find((vehicle) => vehicle.id === selectedVehicleId)?.plate ??
          "Vehículo asignado",
      });
    } catch (error) {
      const classified = classifyApiError(error);
      setOptionsError(classified.message);
      notify.error(classified.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function assignDriver(event) {
    event.preventDefault();
    await submitResource(
      "PUT",
      `/${dialog.id}/driver`,
      Object.fromEntries(new FormData(event.currentTarget)),
      "Conductor asignado a la ruta",
    ).catch(() => {});
  }

  async function updateRoute(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    await submitResource(
      "PATCH",
      `/${dialog.id}`,
      {
        vehicleId: values.vehicleId,
        startsAt: new Date(values.startsAt).toISOString(),
        endsAt: new Date(values.endsAt).toISOString(),
        status: values.status,
      },
      "Ruta actualizada correctamente",
    ).catch(() => {});
  }

  async function confirmRemoval() {
    if (!pendingRemoval) return;

    setRemoving(true);
    try {
      await resource.mutate(
        "DELETE",
        `/${pendingRemoval.id}`,
        undefined,
        "Ruta cancelada correctamente",
      );

      if (mappedRoute?.id === pendingRemoval.id) {
        setMappedRoute(null);
        setStops([]);
        setNavigation(null);
      }

      setPendingRemoval(null);
    } catch {
      // El hook presenta el error seguro de la API.
    } finally {
      setRemoving(false);
    }
  }

  async function showRoute(route) {
    setMappedRoute(route);
    setMapLoading(true);
    setOptionsError("");
    setStops([]);
    setNavigation(null);

    try {
      const [stopsResult, navigationResult] = await Promise.allSettled([
        apiRequest(`/routes/${route.id}/stops`, {
          token: session.token,
        }),
        apiRequest(`/routes/${route.id}/navigation`, {
          token: session.token,
        }),
      ]);

      setStops(stopsResult.status === "fulfilled" ? stopsResult.value : []);
      setNavigation(
        navigationResult.status === "fulfilled" ? navigationResult.value : null,
      );

      const failure = [stopsResult, navigationResult].find(
        (result) => result.status === "rejected",
      );

      if (failure) {
        const msg = formatApiError(failure.reason);
        setOptionsError(msg);
        notify.warning(msg);
      }
    } finally {
      setMapLoading(false);
    }
  }

  async function optimizeRoute(event) {
    event.preventDefault();

    if (!selectedOrderIds.length) {
      const msg = "Seleccione al menos un pedido pendiente.";
      setOptionsError(msg);
      notify.warning(msg);
      return;
    }

    const vehicle = vehicles.find((item) => item.id === selectedVehicleId);
    const totalWeightKg = orders
      .filter((order) => selectedOrderIds.includes(order.id))
      .reduce((total, order) => total + Number(order.weightKg), 0);

    if (vehicle && totalWeightKg > vehicle.capacityKg * 0.95) {
      const msg = `El peso seleccionado supera los ${(vehicle.capacityKg * 0.95).toFixed(2)} kg permitidos para ${vehicle.plate}.`;
      setOptionsError(msg);
      notify.warning(msg);
      return;
    }

    if (!vehicle) {
      const msg =
        "No hay unidades activas que cumplan las condiciones de capacidad.";
      setOptionsError(msg);
      notify.warning(msg);
      return;
    }

    setSubmitting(true);
    setOptionsError("");

    const startsAt = new FormData(event.currentTarget).get("startsAt");

    try {
      const optimized = await apiRequest("/optimizations", {
        token: session.token,
        method: "POST",
        body: JSON.stringify({
          routeId: dialog.id,
          vehicleId: selectedVehicleId,
          orderIds: selectedOrderIds,
          startsAt: new Date(startsAt).toISOString(),
        }),
      });

      setOrders((current) =>
        current.filter((order) => !selectedOrderIds.includes(order.id)),
      );
      setSelectedOrderIds([]);
      invalidateResourceCache("/orders", session.token);
      invalidateResourceCache("/routes", session.token);
      invalidateResourceCache("/indicators", session.token);

      await resource.load();

      const mapped = {
        ...optimized,
        optimized: true,
        vehiclePlate:
          vehicles.find((item) => item.id === optimized.vehicleId)?.plate ??
          vehicle.plate,
      };

      setDialog(null);
      notify.success("Ruta optimizada correctamente");
      await showRoute(mapped);
    } catch (error) {
      const classified = classifyApiError(error);
      setOptionsError(classified.message);
      notify.error(classified.message);
    } finally {
      setSubmitting(false);
    }
  }

  const selectedWeightKg = orders
    .filter((order) => selectedOrderIds.includes(order.id))
    .reduce((total, order) => total + Number(order.weightKg), 0);

  const eligibleVehicles = vehicles
    .filter((vehicle) => vehicle.capacityKg * 0.95 >= selectedWeightKg)
    .sort((left, right) => left.capacityKg - right.capacityKg);

  function selectOrders(ids) {
    const selected = orders.filter((order) => ids.includes(order.id));
    const weight = selected.reduce(
      (total, order) => total + Number(order.weightKg),
      0,
    );
    const suggestions = vehicles
      .filter((vehicle) => vehicle.capacityKg * 0.95 >= weight)
      .sort((left, right) => left.capacityKg - right.capacityKg);

    setSelectedOrderIds(ids);
    setSelectedVehicleId(suggestions[0]?.id ?? "");
    setSuggestedSchedule(suggestSchedule(selected));
  }

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return resource.items.filter((route) => {
      if (statusFilter !== "ALL" && route.status !== statusFilter) return false;
      if (!query) return true;
      return (
        route.vehiclePlate?.toLowerCase().includes(query) ||
        route.driverName?.toLowerCase().includes(query)
      );
    });
  }, [resource.items, search, statusFilter]);

  const summary = useMemo(() => {
    const items = resource.items;
    return {
      total: resource.pagination?.total ?? items.length,
      planned: items.filter((r) => r.status === "PLANNED").length,
      inProgress: items.filter((r) => r.status === "IN_PROGRESS").length,
      completed: items.filter((r) => r.status === "COMPLETED").length,
    };
  }, [resource.items, resource.pagination?.total]);

  return (
    <ResourcePage
      title="Planificación de rutas"
      description="Optimiza hasta 50 pedidos, asigna flota y visualiza la secuencia geográfica calculada."
      {...resource}
      error={resource.error || optionsError}
      skeletonColumns={7}
      actionLabel="Planificar nueva ruta"
      onAction={openNewRouteDialog}
      headerSummary={
        <Grid container spacing={2}>
          <Grid size={{ xs: 6, md: 3 }}>
            <MetricCard
              icon={<RouteRoundedIcon />}
              accent="primary"
              title="Total rutas"
              value={summary.total}
            />
          </Grid>
          <Grid size={{ xs: 6, md: 3 }}>
            <MetricCard
              icon={<ScheduleRoundedIcon />}
              accent="info"
              title="Planificadas"
              value={summary.planned}
            />
          </Grid>
          <Grid size={{ xs: 6, md: 3 }}>
            <MetricCard
              icon={<LocalShippingRoundedIcon />}
              accent="warning"
              title="En curso"
              value={summary.inProgress}
            />
          </Grid>
          <Grid size={{ xs: 6, md: 3 }}>
            <MetricCard
              icon={<CheckCircleRoundedIcon />}
              accent="success"
              title="Completadas"
              value={summary.completed}
            />
          </Grid>
        </Grid>
      }
      toolbar={
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
          <TextField
            size="small"
            placeholder="Buscar por placa o conductor…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            sx={{ flex: 1 }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon fontSize="small" />
                  </InputAdornment>
                ),
              },
            }}
          />
          <TextField
            select
            size="small"
            label="Estado de ruta"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            sx={{ minWidth: { xs: "100%", sm: 190 } }}
          >
            <MenuItem value="ALL">Todos los estados</MenuItem>
            <MenuItem value="PLANNED">Planificada</MenuItem>
            <MenuItem value="IN_PROGRESS">En curso</MenuItem>
            <MenuItem value="COMPLETED">Completada</MenuItem>
            <MenuItem value="CANCELLED">Cancelada</MenuItem>
          </TextField>
        </Stack>
      }
    >
      {!orders.length && (
        <Alert severity="info" sx={{ mb: 2 }}>
          No hay pedidos pendientes disponibles para optimizar en este momento.
        </Alert>
      )}

      {!resource.loading && !resource.items.length && (
        <StateNotice
          kind="empty"
          title="Sin rutas planificadas"
          message="Cree una nueva ruta operativa para asignar vehículo, conductor y optimizar pedidos."
          actionLabel="Planificar nueva ruta"
          onAction={openNewRouteDialog}
        />
      )}

      {!resource.loading &&
        !!resource.items.length &&
        !filteredItems.length && (
          <StateNotice
            kind="empty"
            title="Sin coincidencias"
            message="Ninguna ruta coincide con el filtro aplicado."
            actionLabel="Limpiar filtros"
            onAction={() => {
              setSearch("");
              setStatusFilter("ALL");
            }}
          />
        )}

      {!!filteredItems.length && (
        <Table size="small" sx={{ width: "100%", tableLayout: "fixed" }}>
          <TableHead>
            <TableRow>
              <TableCell sx={{ width: "11%" }}>Vehículo</TableCell>
              <TableCell sx={{ width: "12%" }}>Inicio</TableCell>
              <TableCell sx={{ width: "12%" }}>Fin</TableCell>
              <TableCell sx={{ width: "15%" }}>Conductor</TableCell>
              <TableCell sx={{ width: "12%" }}>Estado</TableCell>
              <TableCell sx={{ width: "13%" }}>Resultado</TableCell>
              <TableCell align="right" sx={{ width: "25%" }}>
                Acciones
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredItems.map((route) => {
              const driverName = route.driverName ?? "Sin asignar";
              const statusCfg = ROUTE_STATUS[route.status] ?? {
                label: route.status,
                color: "default",
              };

              return (
                <TableRow
                  key={route.id}
                  hover
                  selected={mappedRoute?.id === route.id}
                >
                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    <Box
                      component="span"
                      sx={{
                        display: "inline-block",
                        fontFamily: "monospace",
                        fontWeight: 700,
                        px: 1,
                        py: 0.35,
                        borderRadius: 1.5,
                        bgcolor: "action.hover",
                      }}
                    >
                      {route.vehiclePlate}
                    </Box>
                  </TableCell>

                  <DateTimeCell value={route.startsAt} />
                  <DateTimeCell value={route.endsAt} />

                  <TableCell>
                    <Box title={driverName} sx={{ lineHeight: 1.3 }}>
                      <Typography
                        variant="body2"
                        fontWeight={route.driverId ? 600 : 400}
                        color={
                          route.driverId ? "text.primary" : "text.secondary"
                        }
                        noWrap
                      >
                        {driverName}
                      </Typography>
                    </Box>
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      color={statusCfg.color}
                      label={statusCfg.label}
                    />
                  </TableCell>

                  <TableCell sx={{ whiteSpace: "nowrap" }}>
                    {route.optimized ? (
                      <Chip
                        size="small"
                        color="success"
                        label={`${route.distanceKm ?? 0} km / ${route.totalWeightKg ?? 0} kg`}
                      />
                    ) : (
                      <Chip size="small" color="default" label="Manual" />
                    )}
                  </TableCell>

                  <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                    <Stack
                      direction="row"
                      spacing={0.5}
                      sx={{
                        width: "100%",
                        flexWrap: "nowrap",
                        alignItems: "center",
                      }}
                    >
                      <Box sx={{ flex: "1 1 0", minWidth: 0, display: "flex" }}>
                        {route.optimized && (
                          <Button
                            fullWidth
                            size="small"
                            variant={
                              mappedRoute?.id === route.id
                                ? "contained"
                                : "outlined"
                            }
                            sx={{ px: 1 }}
                            onClick={() => showRoute(route)}
                          >
                            Ver mapa
                          </Button>
                        )}

                        {!route.optimized && route.status === "PLANNED" && (
                          <Tooltip
                            title={
                              route.driverId
                                ? "Calcular la ruta con los pedidos pendientes"
                                : "Asigne un conductor para poder optimizar"
                            }
                          >
                            <Box
                              component="span"
                              sx={{ display: "block", width: "100%" }}
                            >
                              <Button
                                fullWidth
                                size="small"
                                variant="outlined"
                                sx={{ px: 1 }}
                                disabled={!orders.length || !route.driverId}
                                onClick={() => {
                                  setSelectedOrderIds([]);
                                  setSelectedVehicleId(route.vehicleId);
                                  setOptionsError("");
                                  setSuggestedSchedule(suggestSchedule([]));
                                  setDialog({
                                    type: "optimization",
                                    ...route,
                                  });
                                }}
                              >
                                Optimizar
                              </Button>
                            </Box>
                          </Tooltip>
                        )}
                      </Box>

                      <Box sx={{ flex: "1 1 0", minWidth: 0, display: "flex" }}>
                        <Button
                          fullWidth
                          size="small"
                          sx={{ px: 1 }}
                          onClick={() =>
                            setDialog({
                              type: "driver",
                              ...route,
                            })
                          }
                        >
                          {route.driverId ? "Reasignar" : "Asignar"}
                        </Button>
                      </Box>

                      <Box
                        sx={{
                          width: 36,
                          flex: "0 0 36px",
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        <RowMenu
                          items={
                            route.status === "CANCELLED" ||
                            route.status === "COMPLETED"
                              ? []
                              : [
                                  {
                                    label: "Editar",
                                    onClick: () =>
                                      setDialog({
                                        type: "edit",
                                        ...route,
                                      }),
                                  },
                                  {
                                    label: "Eliminar",
                                    danger: true,
                                    onClick: () => setPendingRemoval(route),
                                  },
                                ]
                          }
                        />
                      </Box>
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}

      <RouteMap
        route={mappedRoute}
        stops={stops}
        navigation={navigation}
        loading={mapLoading}
      />

      {dialog?.type === "route" && (
        <FormDialog
          open
          title="Nueva ruta operativa"
          onClose={() => setDialog(null)}
          onSubmit={createRoute}
          submitting={submitting}
        >
          {optionsError && <Alert severity="error">{optionsError}</Alert>}

          <Alert severity="info">
            Complete el horario, conductor y pedidos. El sistema recomendará
            automáticamente el vehículo y generará la ruta optimizada.
          </Alert>

          <OrderPicker
            labelId="new-route-orders-label"
            label="Pedidos"
            orders={orders}
            selectedIds={selectedOrderIds}
            onChange={selectOrders}
          />

          {!!selectedOrderIds.length && !!eligibleVehicles.length && (
            <TextField
              select
              label="Vehículo recomendado"
              value={selectedVehicleId}
              onChange={(event) => setSelectedVehicleId(event.target.value)}
              required
              fullWidth
              helperText="La primera opción es la unidad más pequeña que alcanza para la carga."
            >
              {eligibleVehicles.map((vehicle, index) => (
                <MenuItem key={vehicle.id} value={vehicle.id}>
                  {index === 0 ? "Recomendado · " : ""}
                  {vehicle.plate} · {(vehicle.capacityKg * 0.95).toFixed(2)} kg
                  útiles
                </MenuItem>
              ))}
            </TextField>
          )}

          {!!selectedOrderIds.length && !eligibleVehicles.length && (
            <Alert severity="error">
              No hay unidades que soporten {selectedWeightKg.toFixed(2)} kg.
            </Alert>
          )}

          <TextField
            name="driverId"
            label="Conductor"
            select
            required
            fullWidth
            defaultValue=""
          >
            {drivers.map((driver) => (
              <MenuItem key={driver.id} value={driver.id}>
                {driver.name}
              </MenuItem>
            ))}
          </TextField>

          <DateTime12Field
            key={`start-${suggestedSchedule.startsAt}`}
            name="startsAt"
            label="Inicio"
            defaultValue={suggestedSchedule.startsAt}
          />

          <DateTime12Field
            key={`end-${suggestedSchedule.endsAt}`}
            name="endsAt"
            label="Fin (máximo 8 horas)"
            defaultValue={suggestedSchedule.endsAt}
          />

          {!!selectedOrderIds.length && (
            <Alert severity="success">
              Horario sugerido según las ventanas de los pedidos seleccionados.
              Inicio: {formatDateTime(suggestedSchedule.startsAt)}
              {" · "}
              fin: {formatDateTime(suggestedSchedule.endsAt)}. Puede ajustarlo
              antes de confirmar.
            </Alert>
          )}
        </FormDialog>
      )}

      {dialog?.type === "driver" && (
        <FormDialog
          open
          title="Asignar conductor"
          onClose={() => setDialog(null)}
          onSubmit={assignDriver}
          submitting={submitting}
        >
          <TextField
            name="driverId"
            label="Conductor disponible"
            select
            required
            fullWidth
            defaultValue={dialog.driverId ?? ""}
          >
            {drivers.map((driver) => (
              <MenuItem key={driver.id} value={driver.id}>
                {driver.name}
              </MenuItem>
            ))}
          </TextField>
        </FormDialog>
      )}

      {dialog?.type === "edit" && (
        <FormDialog
          open
          title="Editar ruta"
          onClose={() => setDialog(null)}
          onSubmit={updateRoute}
          submitting={submitting}
        >
          <TextField
            name="vehicleId"
            label="Vehículo"
            select
            required
            fullWidth
            defaultValue={dialog.vehicleId}
          >
            {vehicles.map((vehicle) => (
              <MenuItem key={vehicle.id} value={vehicle.id}>
                {vehicle.plate} · {vehicle.capacityKg} kg
              </MenuItem>
            ))}
          </TextField>

          <DateTime12Field
            name="startsAt"
            label="Inicio"
            defaultValue={toLocalDateTimeInput(dialog.startsAt)}
          />

          <DateTime12Field
            name="endsAt"
            label="Fin (máximo 8 horas)"
            defaultValue={toLocalDateTimeInput(dialog.endsAt)}
          />

          <TextField
            name="status"
            label="Estado"
            select
            fullWidth
            defaultValue={dialog.status}
            helperText="En curso y completada reflejan el avance en campo."
          >
            <MenuItem value="PLANNED">Planificada</MenuItem>
            <MenuItem value="IN_PROGRESS">En curso</MenuItem>
            <MenuItem value="COMPLETED">Completada</MenuItem>
            <MenuItem value="CANCELLED">Cancelada</MenuItem>
          </TextField>
        </FormDialog>
      )}

      {dialog?.type === "optimization" && (
        <FormDialog
          open
          title="Optimizar ruta"
          submitLabel="Optimizar"
          onClose={() => setDialog(null)}
          onSubmit={optimizeRoute}
          submitting={submitting}
        >
          {optionsError && <Alert severity="error">{optionsError}</Alert>}

          <Typography variant="body2" color="text.secondary">
            Ordena las paradas y calcula el tiempo de viaje desde el local.
          </Typography>

          <Alert severity="info">
            <strong>{dialog.vehiclePlate}</strong>
            {" · "}
            {dialog.driverName}
          </Alert>

          <DateTime12Field
            key={`optimization-${suggestedSchedule.startsAt}`}
            name="startsAt"
            label="Salida"
            defaultValue={
              selectedOrderIds.length
                ? suggestedSchedule.startsAt
                : toLocalDateTimeInput(dialog.startsAt)
            }
          />

          <OrderPicker
            labelId="orders-label"
            label="Pedidos pendientes"
            orders={orders}
            selectedIds={selectedOrderIds}
            onChange={selectOrders}
            showPriority
          />

          {selectedOrderIds.length > 0 && eligibleVehicles.length > 0 && (
            <TextField
              select
              label="Vehículo recomendado"
              value={selectedVehicleId}
              onChange={(event) => setSelectedVehicleId(event.target.value)}
              fullWidth
              helperText="Se recomienda la unidad activa de menor capacidad suficiente para aprovechar mejor la flota."
            >
              {eligibleVehicles.map((vehicle) => (
                <MenuItem key={vehicle.id} value={vehicle.id}>
                  {vehicle.plate} · {vehicle.capacityKg.toFixed(2)} kg nominales
                  {" · "}
                  {(vehicle.capacityKg * 0.95 - selectedWeightKg).toFixed(2)} kg
                  libres
                </MenuItem>
              ))}
            </TextField>
          )}

          {selectedOrderIds.length > 0 && !eligibleVehicles.length && (
            <Alert severity="error">
              Ningún vehículo activo cubre {selectedWeightKg.toFixed(0)} kg.
            </Alert>
          )}

          <Alert severity="info">
            El sistema verificará las ventanas de entrega y la jornada máxima de
            8 horas. Si un pedido no es factible, no se asignará ninguno.
          </Alert>
        </FormDialog>
      )}

      <ConfirmDialog
        open={Boolean(pendingRemoval)}
        title="Eliminar ruta"
        message={
          pendingRemoval
            ? `Se cancelará la ruta del vehículo ${pendingRemoval.vehiclePlate}.`
            : ""
        }
        confirmLabel="Eliminar"
        confirming={removing}
        onClose={() => setPendingRemoval(null)}
        onConfirm={confirmRemoval}
      />
    </ResourcePage>
  );
}

RoutesPage.propTypes = {
  autoCreate: PropTypes.bool,
  onIntentHandled: PropTypes.func,
};
