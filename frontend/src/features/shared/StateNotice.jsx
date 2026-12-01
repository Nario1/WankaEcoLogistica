import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
import CloudOffRoundedIcon from "@mui/icons-material/CloudOffRounded";
import DnsRoundedIcon from "@mui/icons-material/DnsRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import InboxRoundedIcon from "@mui/icons-material/InboxRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";

const CONFIG = {
  empty: {
    icon: InboxRoundedIcon,
    color: "info",
    defaultTitle: "Sin resultados",
  },
  network: {
    icon: CloudOffRoundedIcon,
    color: "warning",
    defaultTitle: "Error de conexión",
  },
  server: {
    icon: DnsRoundedIcon,
    color: "error",
    defaultTitle: "Error del servidor",
  },
  error: {
    icon: ErrorOutlineRoundedIcon,
    color: "error",
    defaultTitle: "No se pudo completar la consulta",
  },
};

export default function StateNotice({
  kind = "empty",
  title,
  message,
  actionLabel,
  onAction,
  retryLabel = "Reintentar",
  onRetry,
}) {
  const cfg = CONFIG[kind] ?? CONFIG.empty;
  const Icon = cfg.icon;
  const isError = kind === "network" || kind === "server" || kind === "error";

  return (
    <Box
      role={isError ? "alert" : "status"}
      sx={(theme) => {
        const tone = theme.palette[cfg.color] ?? theme.palette.info;
        return {
          p: { xs: 3, sm: 4 },
          borderRadius: 3,
          border: "1px dashed",
          borderColor: alpha(tone.main, 0.35),
          bgcolor: alpha(tone.main, 0.045),
          textAlign: "center",
        };
      }}
    >
      <Stack
        spacing={1.5}
        sx={{ alignItems: "center", maxWidth: 460, mx: "auto" }}
      >
        <Box
          sx={(theme) => {
            const tone = theme.palette[cfg.color] ?? theme.palette.info;
            return {
              width: 48,
              height: 48,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              bgcolor: alpha(tone.main, 0.14),
              color: tone.main,
            };
          }}
        >
          <Icon />
        </Box>
        <Typography component="p" variant="subtitle1" fontWeight={700}>
          {title || cfg.defaultTitle}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {message}
        </Typography>
        {(onRetry || (actionLabel && onAction)) && (
          <Stack direction="row" spacing={1} sx={{ mt: 0.5 }}>
            {onRetry && (
              <Button
                variant="outlined"
                size="small"
                startIcon={<RefreshRoundedIcon />}
                onClick={onRetry}
              >
                {retryLabel}
              </Button>
            )}
            {actionLabel && onAction && (
              <Button variant="contained" size="small" onClick={onAction}>
                {actionLabel}
              </Button>
            )}
          </Stack>
        )}
      </Stack>
    </Box>
  );
}

StateNotice.propTypes = {
  kind: PropTypes.oneOf(["empty", "network", "server", "error"]),
  title: PropTypes.string,
  message: PropTypes.string.isRequired,
  actionLabel: PropTypes.string,
  onAction: PropTypes.func,
  retryLabel: PropTypes.string,
  onRetry: PropTypes.func,
};
