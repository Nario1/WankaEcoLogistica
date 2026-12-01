import { useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import InputAdornment from "@mui/material/InputAdornment";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import Co2RoundedIcon from "@mui/icons-material/Co2Rounded";
import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";
import LocalGasStationRoundedIcon from "@mui/icons-material/LocalGasStationRounded";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import ScaleRoundedIcon from "@mui/icons-material/ScaleRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import TableRowsRoundedIcon from "@mui/icons-material/TableRowsRounded";
import { useAuth } from "../../auth/AuthContext";
import FormDialog from "../shared/FormDialog";
import ConfirmDialog from "../shared/ConfirmDialog";
import MetricCard from "../shared/MetricCard";
import ResourcePage from "../shared/ResourcePage";
import StateNotice from "../shared/StateNotice";
import { useApiResource } from "../shared/useApiResource";
import { numberInput, plateInput } from "../shared/fieldRules";

const emptyVehicle = {
  plate: "",
  capacityKg: "",
  consumptionPerKm: "",
  emissionFactor: "",
  status: "ACTIVE",
};

export default function VehiclesPage({ autoCreate = false, onIntentHandled }) {
  const { session } = useAuth();
  const resource = useApiResource("/vehicles");
  const [editing, setEditing] = useState(null);
  const [pendingRemoval, setPendingRemoval] = useState(null);
  const [removing, setRemoving] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [viewMode, setViewMode] = useState("table");
  const isAdmin = session.user.role === "ADMIN";

  useEffect(() => {
    if (!autoCreate || !isAdmin) return;
    Promise.resolve().then(() => {
      setEditing(emptyVehicle);
      onIntentHandled?.();
    });
  }, [autoCreate, isAdmin, onIntentHandled]);

  async function submit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const body = {
      ...values,
      capacityKg: Number(values.capacityKg),
      consumptionPerKm: Number(values.consumptionPerKm),
      emissionFactor: Number(values.emissionFactor),
    };
    setSubmitting(true);
    try {
      await resource.mutate(
        editing.id ? "PATCH" : "POST",
        editing.id ? `/${editing.id}` : "",
        body,
        editing.id ? "Vehículo actualizado" : "Vehículo registrado",
      );
      setEditing(null);
    } catch {
      /* El hook presenta el error seguro de la API. */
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
        "Vehículo dado de baja",
      );
      setPendingRemoval(null);
    } catch {
      /* El hook presenta el error seguro de la API. */
    } finally {
      setRemoving(false);
    }
  }

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return resource.items.filter((vehicle) => {
      if (statusFilter !== "ALL" && vehicle.status !== statusFilter) {
        return false;
      }
      if (!query) return true;
      return vehicle.plate?.toLowerCase().includes(query);
    });
  }, [resource.items, search, statusFilter]);

  const summary = useMemo(() => {
    const items = resource.items;
    const active = items.filter((v) => v.status === "ACTIVE");
    const totalCapacity = active.reduce(
      (sum, v) => sum + Number(v.capacityKg || 0),
      0,
    );
    return {
      total: resource.pagination?.total ?? items.length,
      available: active.length,
      out: items.length - active.length,
      totalCapacity: Math.round(totalCapacity),
    };
  }, [resource.items, resource.pagination?.total]);

  return (
    <ResourcePage
      title="Vehículos"
      description="Capacidad, consumo, emisiones y disponibilidad de la flota."
      {...resource}
      skeletonColumns={6}
      actionLabel={isAdmin ? "Nuevo vehículo" : undefined}
      onAction={() => setEditing(emptyVehicle)}
      headerSummary={
        <Grid container spacing={2}>
          <Grid size={{ xs: 6, md: 3 }}>
            <MetricCard
              icon={<LocalShippingRoundedIcon />}
              accent="primary"
              title="Total flota"
              value={summary.total}
            />
          </Grid>
          <Grid size={{ xs: 6, md: 3 }}>
            <MetricCard
              icon={<LocalShippingRoundedIcon />}
              accent="success"
              title="Disponibles"
              value={summary.available}
            />
          </Grid>
          <Grid size={{ xs: 6, md: 3 }}>
            <MetricCard
              icon={<LocalGasStationRoundedIcon />}
              accent="warning"
              title="Fuera de servicio"
              value={summary.out}
            />
          </Grid>
          <Grid size={{ xs: 6, md: 3 }}>
            <MetricCard
              icon={<ScaleRoundedIcon />}
              accent="info"
              title="Capacidad activa"
              value={`${summary.totalCapacity} kg`}
            />
          </Grid>
        </Grid>
      }
      toolbar={
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={1.5}
          sx={{ alignItems: { md: "center" }, justifyContent: "space-between" }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={{ flex: 1 }}
          >
            <TextField
              size="small"
              placeholder="Buscar por placa…"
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
              sx={{ minWidth: { xs: "100%", sm: 185 } }}
            >
              <MenuItem value="ALL">Todos los estados</MenuItem>
              <MenuItem value="ACTIVE">Disponible</MenuItem>
              <MenuItem value="OUT_OF_SERVICE">Fuera de servicio</MenuItem>
            </TextField>
          </Stack>
          <ToggleButtonGroup
            exclusive
            size="small"
            value={viewMode}
            onChange={(_e, next) => next && setViewMode(next)}
            aria-label="Modo de visualización de vehículos"
          >
            <ToggleButton value="table" aria-label="Vista en tabla">
              <TableRowsRoundedIcon fontSize="small" />
            </ToggleButton>
            <ToggleButton value="cards" aria-label="Vista en tarjetas">
              <GridViewRoundedIcon fontSize="small" />
            </ToggleButton>
          </ToggleButtonGroup>
        </Stack>
      }
    >
      {!resource.loading && !resource.items.length && (
        <StateNotice
          kind="empty"
          title="Sin vehículos registrados"
          message="No hay vehículos registrados en la flota todavía."
          actionLabel={isAdmin ? "Agregar vehículo" : undefined}
          onAction={isAdmin ? () => setEditing(emptyVehicle) : undefined}
        />
      )}

      {!resource.loading &&
        !!resource.items.length &&
        !filteredItems.length && (
          <StateNotice
            kind="empty"
            title="Sin coincidencias"
            message="Ningún vehículo coincide con el filtro seleccionado."
            actionLabel="Limpiar filtros"
            onAction={() => {
              setSearch("");
              setStatusFilter("ALL");
            }}
          />
        )}

      {!!filteredItems.length && viewMode === "table" && (
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Placa</TableCell>
              <TableCell>Capacidad</TableCell>
              <TableCell>Consumo/km</TableCell>
              <TableCell>Factor emisión</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell align="right">{isAdmin ? "Acciones" : ""}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredItems.map((vehicle) => (
              <TableRow key={vehicle.id} hover>
                <TableCell>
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
                    {vehicle.plate}
                  </Box>
                </TableCell>
                <TableCell sx={{ fontVariantNumeric: "tabular-nums" }}>
                  {vehicle.capacityKg} kg
                </TableCell>
                <TableCell sx={{ fontVariantNumeric: "tabular-nums" }}>
                  {vehicle.consumptionPerKm} L/km
                </TableCell>
                <TableCell sx={{ fontVariantNumeric: "tabular-nums" }}>
                  {vehicle.emissionFactor} kg CO₂/L
                </TableCell>
                <TableCell>
                  <Chip
                    size="small"
                    color={vehicle.status === "ACTIVE" ? "success" : "default"}
                    label={
                      vehicle.status === "ACTIVE"
                        ? "Disponible"
                        : "Fuera de servicio"
                    }
                  />
                </TableCell>
                <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                  {isAdmin && (
                    <Stack
                      direction="row"
                      spacing={0.5}
                      sx={{ justifyContent: "flex-end" }}
                    >
                      <Button size="small" onClick={() => setEditing(vehicle)}>
                        Editar
                      </Button>
                      {vehicle.status === "ACTIVE" && (
                        <Button
                          size="small"
                          color="error"
                          onClick={() => setPendingRemoval(vehicle)}
                        >
                          Eliminar
                        </Button>
                      )}
                    </Stack>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {!!filteredItems.length && viewMode === "cards" && (
        <Grid container spacing={2}>
          {filteredItems.map((vehicle) => (
            <Grid key={vehicle.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Card
                variant="outlined"
                sx={{
                  height: "100%",
                  "&:hover": {
                    borderColor: "primary.main",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <CardContent>
                  <Stack spacing={1.5}>
                    <Stack
                      direction="row"
                      sx={{
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Box
                        sx={{
                          fontFamily: "monospace",
                          fontWeight: 800,
                          fontSize: "1rem",
                          px: 1.25,
                          py: 0.4,
                          borderRadius: 1.5,
                          bgcolor: "action.hover",
                        }}
                      >
                        {vehicle.plate}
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
                    <Divider />
                    <Stack spacing={0.75}>
                      <Stack
                        direction="row"
                        sx={{ justifyContent: "space-between" }}
                      >
                        <Typography variant="caption" color="text.secondary">
                          Capacidad máxima
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {vehicle.capacityKg} kg
                        </Typography>
                      </Stack>
                      <Stack
                        direction="row"
                        sx={{ justifyContent: "space-between" }}
                      >
                        <Typography variant="caption" color="text.secondary">
                          Consumo
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {vehicle.consumptionPerKm} L/km
                        </Typography>
                      </Stack>
                      <Stack
                        direction="row"
                        sx={{
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <Stack
                          direction="row"
                          spacing={0.5}
                          sx={{ alignItems: "center" }}
                        >
                          <Co2RoundedIcon fontSize="small" color="success" />
                          <Typography variant="caption" color="text.secondary">
                            Factor emisión
                          </Typography>
                        </Stack>
                        <Typography variant="body2" fontWeight={600}>
                          {vehicle.emissionFactor} kg/L
                        </Typography>
                      </Stack>
                    </Stack>
                    {isAdmin && (
                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{ pt: 1, justifyContent: "flex-end" }}
                      >
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => setEditing(vehicle)}
                        >
                          Editar
                        </Button>
                        {vehicle.status === "ACTIVE" && (
                          <Button
                            size="small"
                            color="error"
                            onClick={() => setPendingRemoval(vehicle)}
                          >
                            Eliminar
                          </Button>
                        )}
                      </Stack>
                    )}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {editing && (
        <FormDialog
          open
          title={editing.id ? "Editar vehículo" : "Nuevo vehículo"}
          onClose={() => setEditing(null)}
          onSubmit={submit}
          submitting={submitting}
        >
          <TextField
            name="plate"
            label="Placa"
            placeholder="T123456"
            defaultValue={editing.plate}
            required
            slotProps={{ htmlInput: plateInput }}
          />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              name="capacityKg"
              label="Capacidad (kg)"
              placeholder="1000"
              type="number"
              defaultValue={editing.capacityKg}
              required
              fullWidth
              slotProps={{
                htmlInput: numberInput({
                  min: 0.01,
                  max: 100000,
                  title: "La capacidad va de 0.01 a 100000 kg",
                }),
              }}
            />
            <TextField
              name="consumptionPerKm"
              label="Consumo por km (L)"
              placeholder="0.12"
              type="number"
              defaultValue={editing.consumptionPerKm}
              required
              fullWidth
              slotProps={{
                htmlInput: numberInput({
                  min: 0,
                  max: 5,
                  title: "El consumo va de 0 a 5 litros por km",
                }),
              }}
            />
          </Stack>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              name="emissionFactor"
              label="Factor de emisión (kg CO₂/L)"
              placeholder="2.68"
              type="number"
              defaultValue={editing.emissionFactor}
              required
              fullWidth
              slotProps={{
                htmlInput: numberInput({
                  min: 0,
                  max: 20,
                  title: "El factor de emisión va de 0 a 20",
                }),
              }}
            />
            <TextField
              name="status"
              label="Estado"
              select
              defaultValue={editing.status}
              fullWidth
            >
              <MenuItem value="ACTIVE">Disponible</MenuItem>
              <MenuItem value="OUT_OF_SERVICE">Fuera de servicio</MenuItem>
            </TextField>
          </Stack>
        </FormDialog>
      )}

      <ConfirmDialog
        open={Boolean(pendingRemoval)}
        title="Eliminar vehículo"
        message={
          pendingRemoval
            ? `Se dará de baja el vehículo ${pendingRemoval.plate}.`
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

VehiclesPage.propTypes = {
  autoCreate: PropTypes.bool,
  onIntentHandled: PropTypes.func,
};
