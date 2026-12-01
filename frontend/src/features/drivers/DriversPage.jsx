import { useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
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
import Typography from "@mui/material/Typography";
import PeopleRoundedIcon from "@mui/icons-material/PeopleRounded";
import PersonOffRoundedIcon from "@mui/icons-material/PersonOffRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import { useAuth } from "../../auth/AuthContext";
import FormDialog from "../shared/FormDialog";
import ConfirmDialog from "../shared/ConfirmDialog";
import MetricCard from "../shared/MetricCard";
import ResourcePage from "../shared/ResourcePage";
import StateNotice from "../shared/StateNotice";
import { useApiResource } from "../shared/useApiResource";
import {
  emailInput,
  passwordInput,
  personNameInput,
} from "../shared/fieldRules";

const emptyDriver = { name: "", email: "", password: "", status: "ACTIVE" };

function initials(name) {
  return String(name || "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function DriversPage({ autoCreate = false, onIntentHandled }) {
  const { session } = useAuth();
  const resource = useApiResource("/drivers");
  const [editing, setEditing] = useState(null);
  const [pendingRemoval, setPendingRemoval] = useState(null);
  const [removing, setRemoving] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const isAdmin = session.user.role === "ADMIN";

  useEffect(() => {
    if (!autoCreate || !isAdmin) return;
    Promise.resolve().then(() => {
      setEditing({ ...emptyDriver });
      onIntentHandled?.();
    });
  }, [autoCreate, isAdmin, onIntentHandled]);

  async function submit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    if (!values.password) delete values.password;
    setSubmitting(true);
    try {
      await resource.mutate(
        editing.id ? "PATCH" : "POST",
        editing.id ? `/${editing.id}` : "",
        values,
        editing.id ? "Conductor actualizado" : "Conductor registrado",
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
        "Conductor desactivado",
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
    return resource.items.filter((driver) => {
      if (statusFilter !== "ALL" && driver.status !== statusFilter) {
        return false;
      }
      if (!query) return true;
      return (
        driver.name?.toLowerCase().includes(query) ||
        driver.email?.toLowerCase().includes(query)
      );
    });
  }, [resource.items, search, statusFilter]);

  const summary = useMemo(() => {
    const items = resource.items;
    const active = items.filter((d) => d.status === "ACTIVE").length;
    return {
      total: resource.pagination?.total ?? items.length,
      active,
      inactive: items.length - active,
    };
  }, [resource.items, resource.pagination?.total]);

  return (
    <ResourcePage
      title="Conductores"
      description="Personal habilitado para la asignación y ejecución de rutas."
      {...resource}
      skeletonColumns={4}
      actionLabel={isAdmin ? "Nuevo conductor" : undefined}
      onAction={() => setEditing({ ...emptyDriver })}
      headerSummary={
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <MetricCard
              icon={<PeopleRoundedIcon />}
              accent="primary"
              title="Total conductores"
              value={summary.total}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <MetricCard
              icon={<VerifiedUserRoundedIcon />}
              accent="success"
              title="Disponibles"
              value={summary.active}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <MetricCard
              icon={<PersonOffRoundedIcon />}
              accent="warning"
              title="Inactivos"
              value={summary.inactive}
            />
          </Grid>
        </Grid>
      }
      toolbar={
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
          <TextField
            size="small"
            placeholder="Buscar por nombre o correo…"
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
            label="Disponibilidad"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            sx={{ minWidth: { xs: "100%", sm: 190 } }}
          >
            <MenuItem value="ALL">Todos</MenuItem>
            <MenuItem value="ACTIVE">Disponibles</MenuItem>
            <MenuItem value="INACTIVE">Inactivos</MenuItem>
          </TextField>
        </Stack>
      }
    >
      {!resource.loading && !resource.items.length && (
        <StateNotice
          kind="empty"
          title="Sin conductores registrados"
          message="Aún no hay conductores registrados en el sistema."
          actionLabel={isAdmin ? "Registrar conductor" : undefined}
          onAction={isAdmin ? () => setEditing({ ...emptyDriver }) : undefined}
        />
      )}

      {!resource.loading &&
        !!resource.items.length &&
        !filteredItems.length && (
          <StateNotice
            kind="empty"
            title="Sin coincidencias"
            message="Ningún conductor coincide con la búsqueda o filtro aplicado."
            actionLabel="Limpiar filtros"
            onAction={() => {
              setSearch("");
              setStatusFilter("ALL");
            }}
          />
        )}

      {!!filteredItems.length && (
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Conductor</TableCell>
              <TableCell>Correo electrónico</TableCell>
              <TableCell>Disponibilidad</TableCell>
              <TableCell align="right">{isAdmin ? "Acciones" : ""}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredItems.map((driver) => (
              <TableRow key={driver.id} hover>
                <TableCell>
                  <Stack
                    direction="row"
                    spacing={1.25}
                    sx={{ alignItems: "center" }}
                  >
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        fontSize: 12,
                        fontWeight: 700,
                        bgcolor:
                          driver.status === "ACTIVE"
                            ? "primary.main"
                            : "grey.400",
                        color: "#FFFFFF",
                      }}
                    >
                      {initials(driver.name)}
                    </Avatar>
                    <Typography variant="body2" fontWeight={600}>
                      {driver.name}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell sx={{ color: "text.secondary" }}>
                  {driver.email}
                </TableCell>
                <TableCell>
                  <Chip
                    size="small"
                    color={driver.status === "ACTIVE" ? "success" : "default"}
                    label={
                      driver.status === "ACTIVE" ? "Disponible" : "Inactivo"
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
                      <Button
                        size="small"
                        onClick={() => setEditing({ ...driver })}
                      >
                        Editar
                      </Button>
                      {driver.status === "ACTIVE" && (
                        <Button
                          size="small"
                          color="error"
                          onClick={() => setPendingRemoval(driver)}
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

      {editing && (
        <FormDialog
          open
          title={editing.id ? "Editar conductor" : "Nuevo conductor"}
          onClose={() => setEditing(null)}
          onSubmit={submit}
          submitting={submitting}
        >
          <TextField
            name="name"
            label="Nombre completo"
            placeholder="María Quispe Huamán"
            defaultValue={editing.name}
            required
            slotProps={{ htmlInput: personNameInput }}
          />
          <TextField
            name="email"
            label="Correo electrónico"
            placeholder="maria.quispe@wanka.local"
            type="email"
            defaultValue={editing.email}
            required
            slotProps={{ htmlInput: emailInput }}
          />
          <TextField
            name="password"
            label={
              editing.id ? "Nueva contraseña (opcional)" : "Contraseña temporal"
            }
            placeholder={
              editing.id
                ? "Déjela vacía para no cambiarla"
                : "Mínimo 12 caracteres, con letras y números"
            }
            type="password"
            required={!editing.id}
            slotProps={{ htmlInput: passwordInput }}
          />
          {editing.id && (
            <TextField
              name="status"
              label="Estado"
              select
              defaultValue={editing.status}
            >
              <MenuItem value="ACTIVE">Disponible</MenuItem>
              <MenuItem value="INACTIVE">Inactivo</MenuItem>
            </TextField>
          )}
        </FormDialog>
      )}

      <ConfirmDialog
        open={Boolean(pendingRemoval)}
        title="Desactivar conductor"
        message={
          pendingRemoval
            ? `Se desactivará al conductor ${pendingRemoval.name}.`
            : ""
        }
        confirmLabel="Desactivar"
        confirming={removing}
        onClose={() => setPendingRemoval(null)}
        onConfirm={confirmRemoval}
      />
    </ResourcePage>
  );
}

DriversPage.propTypes = {
  autoCreate: PropTypes.bool,
  onIntentHandled: PropTypes.func,
};
