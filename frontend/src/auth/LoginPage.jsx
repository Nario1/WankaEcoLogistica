import { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import Co2RoundedIcon from "@mui/icons-material/Co2Rounded";
import EcoRoundedIcon from "@mui/icons-material/EnergySavingsLeafRounded";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import RouteRoundedIcon from "@mui/icons-material/RouteRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import ColorModeIconDropdown from "../shared-theme/ColorModeIconDropdown";
import { formatApiError } from "../api/client";
import { useAuth } from "./AuthContext";
import { emailInput, loginPasswordInput } from "../features/shared/fieldRules";
import { useNotify } from "../features/shared/notificationContext";

const points = [
  {
    icon: AssignmentRoundedIcon,
    title: "Control integral de operación",
    description: "Pedidos, flota y conductores coordinados en un solo panel.",
  },
  {
    icon: RouteRoundedIcon,
    title: "Trazado vial inteligente",
    description:
      "Rutas optimizadas por calles reales desde el local en Huancayo.",
  },
  {
    icon: Co2RoundedIcon,
    title: "Sostenibilidad medible",
    description:
      "Indicadores precisos de CO₂, ahorro de distancia y nivel de servicio.",
  },
];

export default function LoginPage() {
  const { login } = useAuth();
  const notify = useNotify();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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
      const msg = formatApiError(requestError);
      setError(msg);
      notify.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1.08fr 0.92fr" },
      }}
    >
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "space-between",
          p: { md: 5, lg: 7 },
          color: "common.white",
          background:
            "linear-gradient(152deg, #142D45 0%, #0D4B46 52%, #087443 100%)",
        }}
      >
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            backgroundImage:
              "radial-gradient(circle at 85% 15%, rgba(22, 163, 106, 0.28) 0%, transparent 44%), radial-gradient(circle at 12% 88%, rgba(38, 117, 184, 0.25) 0%, transparent 45%)",
          }}
        />
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            inset: 0,
            opacity: 0.07,
            pointerEvents: "none",
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <Stack
          direction="row"
          spacing={1.5}
          sx={{ position: "relative", alignItems: "center" }}
        >
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2.5,
              display: "grid",
              placeItems: "center",
              bgcolor: "rgba(255,255,255,0.14)",
              border: "1px solid rgba(255,255,255,0.22)",
              backdropFilter: "blur(8px)",
            }}
          >
            <LocalShippingRoundedIcon />
          </Box>
          <Box>
            <Typography
              variant="overline"
              sx={{
                letterSpacing: 1.5,
                fontWeight: 700,
                lineHeight: 1.2,
                display: "block",
              }}
            >
              Huancayo · Última milla
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "rgba(255,255,255,0.75)" }}
            >
              Valle del Mantaro
            </Typography>
          </Box>
        </Stack>

        <Box sx={{ position: "relative", maxWidth: 500, my: 4 }}>
          <Chip
            icon={<EcoRoundedIcon sx={{ color: "#9BE2BE !important" }} />}
            label="Logística urbana baja en emisiones"
            sx={{
              mb: 2.5,
              bgcolor: "rgba(255, 255, 255, 0.12)",
              borderColor: "rgba(255, 255, 255, 0.24)",
              color: "#E8F7EF",
              height: 28,
            }}
          />

          <Typography
            component="h1"
            variant="h2"
            sx={{ fontWeight: 800, letterSpacing: "-0.025em" }}
          >
            WankaEcoLogística
          </Typography>
          <Typography
            sx={{
              mt: 1.75,
              fontSize: "1.05rem",
              lineHeight: 1.6,
              color: "rgba(232, 247, 239, 0.88)",
            }}
          >
            Planifica tus entregas, coordina la flota en tiempo real y reduce el
            impacto ambiental en cada kilómetro recorrido.
          </Typography>

          <Stack spacing={1.5} sx={{ mt: 4 }}>
            {points.map(({ icon: Icon, title, description }) => (
              <Stack
                key={title}
                direction="row"
                spacing={1.75}
                sx={{
                  p: 1.75,
                  borderRadius: 2.5,
                  bgcolor: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  backdropFilter: "blur(6px)",
                  alignItems: "flex-start",
                }}
              >
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    flexShrink: 0,
                    borderRadius: 2,
                    display: "grid",
                    placeItems: "center",
                    bgcolor: "rgba(22, 163, 106, 0.25)",
                    color: "#9BE2BE",
                  }}
                >
                  <Icon fontSize="small" />
                </Box>
                <Box>
                  <Typography variant="subtitle2" fontWeight={700}>
                    {title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "rgba(232, 247, 239, 0.78)", mt: 0.25 }}
                  >
                    {description}
                  </Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        </Box>

        <Stack
          direction="row"
          sx={{
            position: "relative",
            justifyContent: "space-between",
            alignItems: "center",
            color: "rgba(232, 247, 239, 0.75)",
          }}
        >
          <Typography variant="body2">Operación sostenible</Typography>
          <Typography variant="caption">ISO/IEC 25010 · PWA</Typography>
        </Stack>
      </Box>

      <Box
        sx={(theme) => ({
          position: "relative",
          display: "grid",
          placeItems: "center",
          p: { xs: 2, sm: 4 },
          bgcolor: "background.default",
          backgroundImage: `radial-gradient(circle at 50% 0%, ${alpha(
            theme.palette.primary.main,
            0.09,
          )} 0%, transparent 60%)`,
        })}
      >
        <Box sx={{ position: "absolute", top: 16, right: 16 }}>
          <ColorModeIconDropdown />
        </Box>

        <Card
          component="main"
          sx={{
            width: "100%",
            maxWidth: 430,
            p: { xs: 3, sm: 4.5 },
            borderRadius: 3.5,
          }}
        >
          <Stack component="form" spacing={2.5} onSubmit={handleSubmit}>
            <Stack spacing={1.5}>
              <Box
                sx={(theme) => ({
                  width: 48,
                  height: 48,
                  borderRadius: 2.5,
                  display: "grid",
                  placeItems: "center",
                  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                  color: "#FFFFFF",
                  boxShadow: `0 8px 20px -6px ${alpha(
                    theme.palette.primary.main,
                    0.5,
                  )}`,
                })}
              >
                <LocalShippingRoundedIcon />
              </Box>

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
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  Acceso seguro para administradores, operadores y conductores
                </Typography>
              </Box>
            </Stack>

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
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <MailOutlineRoundedIcon fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <TextField
              name="password"
              label="Contraseña"
              placeholder="Ingrese su contraseña"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              fullWidth
              slotProps={{
                htmlInput: loginPasswordInput,
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockRoundedIcon fontSize="small" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        type="button"
                        size="small"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword
                            ? "Ocultar contraseña"
                            : "Mostrar contraseña"
                        }
                        sx={{ border: "none", bgcolor: "transparent" }}
                      >
                        {showPassword ? (
                          <VisibilityOffRoundedIcon fontSize="small" />
                        ) : (
                          <VisibilityRoundedIcon fontSize="small" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={loading}
              sx={{ mt: 0.5 }}
            >
              {loading ? "Ingresando…" : "Ingresar"}
            </Button>
          </Stack>
        </Card>
      </Box>
    </Box>
  );
}
