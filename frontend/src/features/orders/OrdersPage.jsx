import { useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import HourglassTopRoundedIcon from "@mui/icons-material/HourglassTopRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import { useAuth } from "../../auth/AuthContext";
import ConfirmDialog from "../shared/ConfirmDialog";
import FormDialog from "../shared/FormDialog";
import MetricCard from "../shared/MetricCard";
import ResourcePage from "../shared/ResourcePage";
import StateNotice from "../shared/StateNotice";
import { useApiResource } from "../shared/useApiResource";
import LocationPicker from "./LocationPicker";
import { formatTime } from "../../utils/format";
import Time12Field from "../shared/Time12Field";
import { addressInput, numberInput, productInput } from "../shared/fieldRules";

const emptyOrder = {
  productName: "",
  address: "",
  latitude: "",
  longitude: "",
  weightKg: "",
  priority: "NORMAL",
  windowStart: "08:00",
  windowEnd: "10:00",
};

const ORDER_STATUS = {
  PENDING: { label: "Pendiente", color: "warning" },
  PLANNED: { label: "Planificado", color: "info" },
  CANCELLED: { label: "Cancelado", color: "error" },
};

export default function OrdersPage({ autoCreate = false, onIntentHandled }) {
  const { session } = useAuth();
  const resource = useApiResource("/orders");
  const canEdit = ["ADMIN", "OPERATOR"].includes(session.user.role);

  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [pendingRemoval, setPendingRemoval] = useState(null);
  const [removing, setRemoving] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");

  useEffect(() => {
    if (!autoCreate || !canEdit) return;
    Promise.resolve().then(() => {
      setEditing({ ...emptyOrder });
      onIntentHandled?.();
    });
  }, [autoCreate, canEdit, onIntentHandled]);

  const close = () => setEditing(null);

  const updateField = (field) => (event) => {
    setEditing((current) => ({
      ...current,
      [field]: event.target.value,
    }));
  };

  const updateLocation = (latitude, longitude) => {
    setEditing((current) => ({
      ...current,
      latitude:
        latitude == null || latitude === "" ? "" : Number(latitude).toFixed(6),
      longitude:
        longitude == null || longitude === ""
          ? ""
          : Number(longitude).toFixed(6),
    }));
  };

  async function submit(event) {
    event.preventDefault();

    const values = Object.fromEntries(new FormData(event.currentTarget));
    const body = {
      ...values,
      latitude: Number(editing.latitude),
      longitude: Number(editing.longitude),
      weightKg: Number(values.weightKg),
    };

    setSubmitting(true);
    try {
      await resource.mutate(
        editing.id ? "PATCH" : "POST",
        editing.id ? `/${editing.id}` : "",
        body,
        editing.id
          ? "Pedido actualizado correctamente"
          : "Pedido registrado correctamente",
      );
      close();
    } catch {
      // El hook presenta el error y notificación segura de la API.
    } finally {
      setSubmitting(false);
    }
  }

  async function confirmRemoval() {
    if (!pendingRemoval) return;

    setRemoving(true);
    try {
      await resource.mutate(
        "DELETE",
        `/${pendingRemoval.id}`,
        undefined,
        "Pedido cancelado correctamente",
      );
      setPendingRemoval(null);
    } catch {
      // El hook presenta el error seguro de la API.
    } finally {
      setRemoving(false);
    }
  }

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return resource.items.filter((order) => {
      if (statusFilter !== "ALL" && order.status !== statusFilter) return false;
      if (priorityFilter !== "ALL" && order.priority !== priorityFilter) {
        return false;
      }
      if (!query) return true;
      return (
        order.productName?.toLowerCase().includes(query) ||
        order.address?.toLowerCase().includes(query)
      );
    });
  }, [priorityFilter, resource.items, search, statusFilter]);

  const counts = useMemo(() => {
    const items = resource.items;
    return {
      total: resource.pagination?.total ?? items.length,
      pending: items.filter((o) => o.status === "PENDING").length,
      planned: items.filter((o) => o.status === "PLANNED").length,
      high: items.filter((o) => o.priority === "HIGH").length,
    };
  }, [resource.items, resource.pagination?.total]);

  return (
    <ResourcePage
      title="Pedidos"
      description="Registre la entrega, filtre por estado o prioridad y seleccione su ubicación en el mapa."
      {...resource}
      skeletonColumns={7}
      actionLabel={canEdit ? "Nuevo pedido" : undefined}
      onAction={() => setEditing({ ...emptyOrder })}
      headerSummary={
        <Grid container spacing={2}>
          <Grid size={{ xs: 6, md: 3 }}>
            <MetricCard
              icon={<AssignmentRoundedIcon />}
              accent="primary"
              title="Total registrados"
              value={counts.total}
            />
          </Grid>
          <Grid size={{ xs: 6, md: 3 }}>
            <MetricCard
              icon={<HourglassTopRoundedIcon />}
              accent="warning"
              title="Pendientes (página)"
              value={counts.pending}
            />
          </Grid>
          <Grid size={{ xs: 6, md: 3 }}>
            <MetricCard
              icon={<CheckCircleRoundedIcon />}
              accent="info"
              title="Planificados (página)"
              value={counts.planned}
            />
          </Grid>
          <Grid size={{ xs: 6, md: 3 }}>
            <MetricCard
              icon={<AssignmentRoundedIcon />}
              accent="error"
              title="Prioridad alta (página)"
              value={counts.high}
            />
          </Grid>
        </Grid>
      }
      toolbar={
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={1.5}
          sx={{ alignItems: { md: "center" } }}
        >
          <TextField
            size="small"
            placeholder="Buscar por producto o dirección…"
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
            label="Estado"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            sx={{ minWidth: { xs: "100%", md: 170 } }}
          >
            <MenuItem value="ALL">Todos los estados</MenuItem>
            <MenuItem value="PENDING">Pendiente</MenuItem>
            <MenuItem value="PLANNED">Planificado</MenuItem>
            <MenuItem value="CANCELLED">Cancelado</MenuItem>
          </TextField>
          <TextField
            select
            size="small"
            label="Prioridad"
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
            sx={{ minWidth: { xs: "100%", md: 160 } }}
          >
            <MenuItem value="ALL">Todas</MenuItem>
            <MenuItem value="HIGH">Alta</MenuItem>
            <MenuItem value="NORMAL">Normal</MenuItem>
          </TextField>
        </Stack>
      }
    >
      {!resource.loading && !resource.items.length && (
        <StateNotice
          kind="empty"
          title="Aún no hay pedidos"
          message="Cree el primer pedido marcando su punto de entrega en el mapa."
          actionLabel={canEdit ? "Registrar pedido" : undefined}
          onAction={canEdit ? () => setEditing({ ...emptyOrder }) : undefined}
        />
      )}

      {!resource.loading &&
        !!resource.items.length &&
        !filteredItems.length && (
          <StateNotice
            kind="empty"
            title="Sin coincidencias"
            message="Ningún pedido coincide con los filtros de búsqueda actuales."
            actionLabel="Limpiar filtros"
            onAction={() => {
              setSearch("");
              setStatusFilter("ALL");
              setPriorityFilter("ALL");
            }}
          />
        )}

      {!!filteredItems.length && (
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Producto o carga</TableCell>
              <TableCell>Dirección</TableCell>
              <TableCell>Ubicación</TableCell>
              <TableCell>Peso</TableCell>
              <TableCell>Prioridad</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell>Ventana</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredItems.map((order) => {
              const statusCfg = ORDER_STATUS[order.status] ?? {
                label: order.status,
                color: "default",
              };
              return (
                <TableRow key={order.id} hover>
                  <TableCell>
                    <Typography variant="body2" fontWeight={600}>
                      {order.productName}
                    </Typography>
                  </TableCell>

                  <TableCell>{order.address}</TableCell>

                  <TableCell>
                    <Box
                      component="span"
                      sx={{
                        display: "inline-block",
                        fontFamily: "monospace",
                        fontSize: 12,
                        px: 1,
                        py: 0.35,
                        borderRadius: 1.5,
                        bgcolor: "action.hover",
                        color: "text.secondary",
                      }}
                    >
                      {Number(order.latitude).toFixed(5)},{" "}
                      {Number(order.longitude).toFixed(5)}
                    </Box>
                  </TableCell>

                  <TableCell
                    sx={{
                      fontVariantNumeric: "tabular-nums",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {order.weightKg} kg
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      color={order.priority === "HIGH" ? "warning" : "default"}
                      label={order.priority === "HIGH" ? "Alta" : "Normal"}
                    />
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      color={statusCfg.color}
                      label={statusCfg.label}
                    />
                  </TableCell>

                  <TableCell
                    sx={{
                      fontVariantNumeric: "tabular-nums",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {formatTime(order.windowStart)}–
                    {formatTime(order.windowEnd)}
                  </TableCell>

                  <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                    <Stack
                      direction="row"
                      spacing={0.5}
                      sx={{ justifyContent: "flex-end" }}
                    >
                      <Tooltip title="Consultar detalle">
                        <IconButton
                          size="small"
                          aria-label={`Consultar ${order.productName}`}
                          onClick={() => setViewing(order)}
                        >
                          <VisibilityRoundedIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>

                      {canEdit && (
                        <Tooltip title="Editar pedido">
                          <IconButton
                            size="small"
                            aria-label={`Editar ${order.productName}`}
                            onClick={() => setEditing({ ...order })}
                          >
                            <EditRoundedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}

                      {canEdit && order.status === "PENDING" && (
                        <Tooltip title="Cancelar pedido">
                          <IconButton
                            size="small"
                            color="error"
                            aria-label={`Cancelar ${order.productName}`}
                            onClick={() => setPendingRemoval(order)}
                          >
                            <CancelOutlinedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}

      {viewing && (
        <Dialog open fullWidth maxWidth="xs" onClose={() => setViewing(null)}>
          <DialogTitle>Detalle del pedido</DialogTitle>
          <DialogContent dividers>
            <Stack spacing={1.5}>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Producto o carga
                </Typography>
                <Typography variant="subtitle1" fontWeight={700}>
                  {viewing.productName}
                </Typography>
              </Box>
              <Divider />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Dirección
                </Typography>
                <Typography variant="body2">{viewing.address}</Typography>
              </Box>
              <Stack direction="row" spacing={3}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Peso
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {viewing.weightKg} kg
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Ventana de entrega
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {formatTime(viewing.windowStart)} –{" "}
                    {formatTime(viewing.windowEnd)}
                  </Typography>
                </Box>
              </Stack>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Coordenadas
                </Typography>
                <Typography variant="body2" fontFamily="monospace">
                  {Number(viewing.latitude).toFixed(6)},{" "}
                  {Number(viewing.longitude).toFixed(6)}
                </Typography>
              </Box>
              <Stack direction="row" spacing={1}>
                <Chip
                  size="small"
                  color={viewing.priority === "HIGH" ? "warning" : "default"}
                  label={`Prioridad: ${viewing.priority === "HIGH" ? "Alta" : "Normal"}`}
                />
                <Chip
                  size="small"
                  color={ORDER_STATUS[viewing.status]?.color ?? "default"}
                  label={ORDER_STATUS[viewing.status]?.label ?? viewing.status}
                />
              </Stack>
            </Stack>
          </DialogContent>
          <DialogActions>
            {canEdit && (
              <Button
                onClick={() => {
                  const target = viewing;
                  setViewing(null);
                  setEditing({ ...target });
                }}
              >
                Editar
              </Button>
            )}
            <Button variant="contained" onClick={() => setViewing(null)}>
              Cerrar
            </Button>
          </DialogActions>
        </Dialog>
      )}

      {editing && (
        <FormDialog
          open
          maxWidth="md"
          title={editing.id ? "Editar pedido" : "Nuevo pedido"}
          onClose={close}
          onSubmit={submit}
          submitting={submitting}
        >
          <Alert severity="info">
            Complete los datos y marque con precisión el destino. Esta ubicación
            se utilizará para optimizar la ruta.
          </Alert>

          <TextField
            name="productName"
            label="Producto o carga transportada"
            placeholder="4 cajas de productos de limpieza"
            value={editing.productName}
            onChange={updateField("productName")}
            required
            fullWidth
            slotProps={{
              htmlInput: productInput,
            }}
          />

          <TextField
            name="address"
            label="Dirección o referencia"
            placeholder="Av. Ferrocarril 123, Huancayo"
            value={editing.address}
            onChange={updateField("address")}
            required
            fullWidth
            slotProps={{
              htmlInput: addressInput,
            }}
          />

          <LocationPicker
            latitude={editing.latitude}
            longitude={editing.longitude}
            onChange={updateLocation}
          />

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              name="latitude"
              label="Latitud"
              placeholder="-12.065100"
              type="number"
              value={editing.latitude}
              onChange={updateField("latitude")}
              required
              fullWidth
              slotProps={{
                htmlInput: numberInput({
                  min: -90,
                  max: 90,
                  maxDecimals: 6,
                  title: "La latitud va de -90 a 90",
                  allowNegative: true,
                }),
              }}
            />

            <TextField
              name="longitude"
              label="Longitud"
              placeholder="-75.204900"
              type="number"
              value={editing.longitude}
              onChange={updateField("longitude")}
              required
              fullWidth
              helperText="Coordenada oeste de Huancayo, alrededor de -75.20."
              slotProps={{
                htmlInput: numberInput({
                  min: -180,
                  max: 180,
                  maxDecimals: 6,
                  title: "La longitud va de -180 a 180",
                  allowNegative: true,
                }),
              }}
            />
          </Stack>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              name="weightKg"
              label="Peso (kg)"
              placeholder="Ej. 25"
              type="number"
              value={editing.weightKg}
              onChange={updateField("weightKg")}
              required
              fullWidth
              slotProps={{
                htmlInput: numberInput({
                  min: 0.01,
                  max: 100000,
                  title: "El peso va de 0.01 a 100000 kg",
                }),
              }}
            />

            <TextField
              name="priority"
              label="Prioridad"
              select
              value={editing.priority}
              onChange={updateField("priority")}
              fullWidth
              helperText="Alta se atiende antes que una entrega normal."
            >
              <MenuItem value="NORMAL">Normal</MenuItem>
              <MenuItem value="HIGH">Alta</MenuItem>
            </TextField>
          </Stack>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <input
              type="hidden"
              name="windowStart"
              value={editing.windowStart}
            />

            <Time12Field
              label="Inicio"
              value={editing.windowStart}
              onChange={(value) =>
                setEditing((current) => ({
                  ...current,
                  windowStart: value,
                }))
              }
            />

            <input type="hidden" name="windowEnd" value={editing.windowEnd} />

            <Time12Field
              label="Fin"
              value={editing.windowEnd}
              onChange={(value) =>
                setEditing((current) => ({
                  ...current,
                  windowEnd: value,
                }))
              }
            />
          </Stack>
        </FormDialog>
      )}

      <ConfirmDialog
        open={Boolean(pendingRemoval)}
        title="Cancelar pedido"
        message={
          pendingRemoval
            ? `¿Está seguro de que desea cancelar el pedido "${pendingRemoval.productName}"? Esta acción no se puede deshacer.`
            : ""
        }
        confirmLabel="Cancelar pedido"
        confirming={removing}
        onClose={() => setPendingRemoval(null)}
        onConfirm={confirmRemoval}
      />
    </ResourcePage>
  );
}

OrdersPage.propTypes = {
  autoCreate: PropTypes.bool,
  onIntentHandled: PropTypes.func,
};
