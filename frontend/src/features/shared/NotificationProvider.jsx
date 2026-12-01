import { useCallback, useMemo, useState } from "react";
import PropTypes from "prop-types";
import Alert from "@mui/material/Alert";
import IconButton from "@mui/material/IconButton";
import Slide from "@mui/material/Slide";
import Snackbar from "@mui/material/Snackbar";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ErrorRoundedIcon from "@mui/icons-material/ErrorRounded";
import InfoRoundedIcon from "@mui/icons-material/InfoRounded";
import WarningRoundedIcon from "@mui/icons-material/WarningRounded";
import { NotificationContext, classifyApiError } from "./notificationContext";

const MAX_HISTORY = 20;

const SEVERITY_ICONS = {
  success: <CheckCircleRoundedIcon fontSize="small" />,
  error: <ErrorRoundedIcon fontSize="small" />,
  warning: <WarningRoundedIcon fontSize="small" />,
  info: <InfoRoundedIcon fontSize="small" />,
};

function SlideUpTransition(props) {
  return <Slide {...props} direction="up" />;
}

export function NotificationProvider({ children }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [queue, setQueue] = useState([]);
  const [history, setHistory] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [open, setOpen] = useState(false);

  const current = queue[0] ?? null;

  const push = useCallback((severity, message, { duration = 4500 } = {}) => {
    if (!message) return;
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const entry = {
      id,
      severity,
      message,
      duration,
      createdAt: new Date().toISOString(),
    };
    setQueue((prev) => [...prev, entry]);
    setHistory((prev) => [entry, ...prev].slice(0, MAX_HISTORY));
    setUnreadCount((prev) => prev + 1);
    setOpen(true);
  }, []);

  const handleClose = useCallback((_event, reason) => {
    if (reason === "clickaway") return;
    setOpen(false);
  }, []);

  const handleExited = useCallback(() => {
    setQueue((prev) => {
      const rest = prev.slice(1);
      if (rest.length) {
        setOpen(true);
      }
      return rest;
    });
  }, []);

  const markAllRead = useCallback(() => {
    setUnreadCount(0);
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    setUnreadCount(0);
  }, []);

  const api = useMemo(
    () => ({
      success: (message, opts) => push("success", message, opts),
      error: (message, opts) => push("error", message, opts),
      warning: (message, opts) => push("warning", message, opts),
      info: (message, opts) => push("info", message, opts),
      notifyApiError: (error) => {
        const classified = classifyApiError(error);
        if (classified.kind === "auth") {
          push("warning", classified.message, { duration: 5500 });
          return classified;
        }
        push("error", classified.message, { duration: 5500 });
        return classified;
      },
      history,
      unreadCount,
      markAllRead,
      clearHistory,
    }),
    [clearHistory, history, markAllRead, push, unreadCount],
  );

  return (
    <NotificationContext.Provider value={api}>
      {children}
      <Snackbar
        key={current?.id}
        open={Boolean(current) && open}
        autoHideDuration={current?.duration ?? 4500}
        onClose={handleClose}
        slots={{ transition: SlideUpTransition }}
        slotProps={{
          transition: { onExited: handleExited },
        }}
        anchorOrigin={
          isMobile
            ? { vertical: "bottom", horizontal: "center" }
            : { vertical: "bottom", horizontal: "right" }
        }
        sx={{
          maxWidth: { xs: "calc(100vw - 24px)", sm: 420 },
          mb: { xs: 1, sm: 1.5 },
          mr: { sm: 1.5 },
        }}
      >
        {current ? (
          <Alert
            severity={current.severity}
            icon={SEVERITY_ICONS[current.severity]}
            variant="filled"
            onClose={handleClose}
            sx={(muiTheme) => {
              const paletteMap = {
                success: {
                  bg: "#16A36A",
                  darkBg: "#087443",
                  color: "#FFFFFF",
                },
                error: {
                  bg: "#DC2626",
                  darkBg: "#991B1B",
                  color: "#FFFFFF",
                },
                warning: {
                  bg: "#EA580C",
                  darkBg: "#C2410C",
                  color: "#FFFFFF",
                },
                info: {
                  bg: "#2675B8",
                  darkBg: "#142D45",
                  color: "#FFFFFF",
                },
              };
              const tone = paletteMap[current.severity] ?? paletteMap.info;
              return {
                width: "100%",
                borderRadius: 3,
                border: "none",
                backgroundColor: tone.bg,
                color: tone.color,
                boxShadow: "0 14px 30px -8px rgba(20, 45, 69, 0.35)",
                "& .MuiAlert-icon": {
                  color: "#FFFFFF",
                },
                "& .MuiAlert-message": {
                  fontWeight: 500,
                },
                ...muiTheme.applyStyles("dark", {
                  backgroundColor: tone.darkBg,
                }),
              };
            }}
            action={
              <IconButton
                size="small"
                aria-label="Cerrar notificación"
                onClick={handleClose}
                sx={{
                  color: "#FFFFFF",
                  border: "none",
                  bgcolor: "transparent",
                  "&:hover": {
                    bgcolor: "rgba(255, 255, 255, 0.16)",
                    color: "#FFFFFF",
                  },
                }}
              >
                <CloseRoundedIcon fontSize="small" />
              </IconButton>
            }
          >
            {current.message}
          </Alert>
        ) : undefined}
      </Snackbar>
    </NotificationContext.Provider>
  );
}

NotificationProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
