import { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CssBaseline from "@mui/material/CssBaseline";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import AppTheme from "../shared-theme/AppTheme";
import { formatApiError } from "../api/client";
import { useAuth } from "./AuthContext";
import { emailInput, loginPasswordInput } from "../features/shared/fieldRules";

const points = [
  "Pedidos, flota y conductores en un solo panel",
  "Rutas por calles reales desde el local en Huancayo",
  "Indicadores de CO₂, distancia y nivel de servicio",
];

export default function LoginPage() {
  const { login } = useAuth();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    setLoading(true);
    setError("");

    try {
      await login({
        email: data.get("email"),
        password: data.get("password"),
      });
    } catch (requestError) {
      setError(formatApiError(requestError));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppTheme>
      <CssBaseline enableColorScheme />

      <Box
        sx={{
          minHeight: "100dvh",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" },
        }}
      >
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            flexDirection: "column",
            justifyContent: "space-between",
            p: { md: 6, lg: 8 },
            color: "common.white",
            background:
              "linear-gradient(165deg, #0c3b2e 0%, #146c43 58%, #1b7a4b 100%)",
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                display: "grid",
                placeItems: "center",
                bgcolor: "rgba(255,255,255,0.16)",
              }}
            >
              <LocalShippingRoundedIcon />
            </Box>
            <Typography variant="overline" sx={{ letterSpacing: 1.4 }}>
              Huancayo · última milla
            </Typography>
          </Stack>

          <Box>
            <Typography component="h1" variant="h3" fontWeight={700}>
              WankaEcoLogística
            </Typography>
            <Typography
              sx={{ mt: 2, maxWidth: 440, color: "rgba(255,255,255,0.88)" }}
            >
              Planifica las entregas, sigue la flota y mide el ahorro de
              distancia y las emisiones en un solo lugar.
            </Typography>
            <Box
              component="ul"
              sx={{
                mt: 4,
                mb: 0,
                pl: 2.5,
                display: "flex",
                flexDirection: "column",
                gap: 1.5,
              }}
            >
              {points.map((point) => (
                <Typography component="li" key={point}>
                  {point}
                </Typography>
              ))}
            </Box>
          </Box>

          <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.72)" }}>
            Operación sostenible
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",
            placeItems: "center",
            p: 2,
            bgcolor: "background.default",
          }}
        >
          <Card
            component="main"
            sx={{
              width: "100%",
              maxWidth: 420,
              p: 4,
              boxShadow: "0 12px 40px rgba(12, 59, 46, 0.08)",
            }}
          >
            <Stack component="form" spacing={2.5} onSubmit={handleSubmit}>
              <Box>
                <Typography
                  component="h1"
                  variant="h4"
                  fontWeight={700}
                  sx={{ display: { md: "none" } }}
                >
                  WankaEcoLogística
                </Typography>
                <Typography
                  component="p"
                  variant="h5"
                  fontWeight={700}
                  sx={{ display: { xs: "none", md: "block" } }}
                >
                  Ingreso al panel
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                  Acceso seguro al panel operativo
                </Typography>
              </Box>

              {error && <Alert severity="error">{error}</Alert>}

              <TextField
                name="email"
                label="Correo electrónico"
                placeholder="correo@empresa.com"
                type="email"
                autoComplete="username"
                required
                autoFocus
                fullWidth
                slotProps={{
                  htmlInput: emailInput,
                }}
              />

              <TextField
                name="password"
                label="Contraseña"
                placeholder="Ingrese su contraseña"
                type="password"
                autoComplete="current-password"
                required
                fullWidth
                slotProps={{
                  htmlInput: loginPasswordInput,
                }}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                disabled={loading}
              >
                {loading ? "Ingresando…" : "Ingresar"}
              </Button>
            </Stack>
          </Card>
        </Box>
      </Box>
    </AppTheme>
  );
}
