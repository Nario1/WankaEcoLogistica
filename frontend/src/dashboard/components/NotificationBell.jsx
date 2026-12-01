import { useState } from "react";
import Badge from "@mui/material/Badge";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Popover from "@mui/material/Popover";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ErrorRoundedIcon from "@mui/icons-material/ErrorRounded";
import InfoRoundedIcon from "@mui/icons-material/InfoRounded";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import WarningRoundedIcon from "@mui/icons-material/WarningRounded";
import { useNotify } from "../../features/shared/notificationContext";
import { formatDateTime } from "../../utils/format";

const SEVERITY_META = {
  success: { icon: CheckCircleRoundedIcon, color: "success.main" },
  error: { icon: ErrorRoundedIcon, color: "error.main" },
  warning: { icon: WarningRoundedIcon, color: "warning.main" },
  info: { icon: InfoRoundedIcon, color: "info.main" },
};

export default function NotificationBell() {
  const { history, unreadCount, markAllRead, clearHistory } = useNotify();
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
    markAllRead();
  };

  return (
    <>
      <Tooltip title="Notificaciones">
        <IconButton
          size="small"
          aria-label="Notificaciones"
          aria-expanded={open ? "true" : undefined}
          onClick={handleOpen}
        >
          <Badge
            color="primary"
            variant={unreadCount > 0 ? "dot" : "standard"}
            badgeContent={unreadCount > 0 ? unreadCount : 0}
          >
            <NotificationsNoneRoundedIcon fontSize="small" />
          </Badge>
        </IconButton>
      </Tooltip>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          paper: {
            sx: {
              width: { xs: "calc(100vw - 24px)", sm: 360 },
              maxHeight: 420,
              mt: 1,
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              boxShadow: "0 16px 40px -12px rgba(20, 45, 69, 0.22)",
            },
          },
        }}
      >
        <Stack
          direction="row"
          sx={{
            px: 2,
            py: 1.5,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="subtitle2" fontWeight={700}>
            Notificaciones de la sesión
          </Typography>
          {history.length > 0 && (
            <Button size="small" variant="text" onClick={clearHistory}>
              Limpiar
            </Button>
          )}
        </Stack>
        <Divider />

        {!history.length ? (
          <Box sx={{ p: 3, textAlign: "center" }}>
            <Typography variant="body2" color="text.secondary">
              No hay notificaciones recientes en esta sesión.
            </Typography>
          </Box>
        ) : (
          <Stack
            divider={<Divider />}
            sx={{ maxHeight: 340, overflowY: "auto" }}
          >
            {history.map((item) => {
              const meta = SEVERITY_META[item.severity] ?? SEVERITY_META.info;
              const Icon = meta.icon;
              return (
                <Stack
                  key={item.id}
                  direction="row"
                  spacing={1.25}
                  sx={(theme) => ({
                    p: 1.5,
                    alignItems: "flex-start",
                    "&:hover": {
                      bgcolor: alpha(theme.palette.primary.main, 0.04),
                    },
                  })}
                >
                  <Box sx={{ color: meta.color, mt: 0.25, flexShrink: 0 }}>
                    <Icon fontSize="small" />
                  </Box>
                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography variant="body2" fontWeight={500}>
                      {item.message}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {formatDateTime(item.createdAt)}
                    </Typography>
                  </Box>
                </Stack>
              );
            })}
          </Stack>
        )}
      </Popover>
    </>
  );
}
