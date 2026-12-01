import { useState } from "react";
import Alert from "@mui/material/Alert";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useAuth } from "../../auth/AuthContext";
import FormDialog from "../shared/FormDialog";
import ConfirmDialog from "../shared/ConfirmDialog";
import ResourcePage from "../shared/ResourcePage";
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

export default function DriversPage() {
  const { session } = useAuth();
  const resource = useApiResource("/drivers");
  const [editing, setEditing] = useState(null);
  const [pendingRemoval, setPendingRemoval] = useState(null);
  const [removing, setRemoving] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const isAdmin = session.user.role === "ADMIN";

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
      await resource.mutate("DELETE", `/${pendingRemoval.id}`);
      setPendingRemoval(null);
    } catch {
      /* El hook presenta el error seguro de la API. */
    } finally {
      setRemoving(false);
    }
  }

  return (
    <ResourcePage
      title="Conductores"
      description="Personal habilitado para la asignación de rutas."
      {...resource}
      actionLabel={isAdmin ? "Nuevo conductor" : undefined}
      onAction={() => setEditing({ ...emptyDriver })}
    >
      {!resource.loading && !resource.items.length ? (
        <Alert severity="info">
          Aún no hay conductores registrados en el sistema.
        </Alert>
      ) : (
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Nombre</TableCell>
              <TableCell>Correo</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell align="right">{isAdmin ? "Acciones" : ""}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {resource.items.map((driver) => (
              <TableRow key={driver.id} hover>
                <TableCell>
                  <Stack
                    direction="row"
                    spacing={1.25}
                    sx={{ alignItems: "center" }}
                  >
                    <Avatar
                      sx={{
                        width: 30,
                        height: 30,
                        fontSize: 11,
                        fontWeight: 700,
                        bgcolor: "primary.main",
                        color: "primary.contrastText",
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
        title="Eliminar conductor"
        message={
          pendingRemoval
            ? `Se desactivará al conductor ${pendingRemoval.name}.`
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
