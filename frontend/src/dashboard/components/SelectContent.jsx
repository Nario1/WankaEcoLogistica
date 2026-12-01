import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
import EcoRoundedIcon from "@mui/icons-material/EnergySavingsLeafRounded";

function useOnline() {
  const [online, setOnline] = useState(
    () => globalThis.navigator?.onLine ?? true,
  );
  useEffect(() => {
    const up = () => setOnline(true);
    const down = () => setOnline(false);
    globalThis.addEventListener("online", up);
    globalThis.addEventListener("offline", down);
    return () => {
      globalThis.removeEventListener("online", up);
      globalThis.removeEventListener("offline", down);
    };
  }, []);
  return online;
}

export default function SelectContent({
  collapsed = false,
  darkSidebar = true,
}) {
  const online = useOnline();

  return (
    <Box
      sx={{
        display: "flex",
        gap: 1.5,
        alignItems: "center",
        justifyContent: collapsed ? "center" : "flex-start",
        width: "100%",
        minWidth: 0,
      }}
    >
      <Box
        sx={(theme) => ({
          display: "grid",
          placeItems: "center",
          width: 40,
          height: 40,
          flexShrink: 0,
          borderRadius: 2.5,
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: "#FFFFFF",
          boxShadow: `0 6px 16px -4px ${alpha("#16A36A", 0.55)}`,
        })}
      >
        <EcoRoundedIcon fontSize="small" />
      </Box>

      {!collapsed && (
        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="subtitle2"
            fontWeight={700}
            noWrap
            sx={{
              color: darkSidebar ? "#FFFFFF" : "text.primary",
              letterSpacing: "-0.01em",
              lineHeight: 1.25,
            }}
          >
            WankaEcoLogística
          </Typography>
          <Stack
            direction="row"
            spacing={0.75}
            sx={{ alignItems: "center", mt: 0.25 }}
          >
            <Box
              sx={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                bgcolor: online ? "#16A36A" : "#F59E0B",
                boxShadow: online
                  ? "0 0 0 3px rgba(22, 163, 106, 0.28)"
                  : "0 0 0 3px rgba(245, 158, 11, 0.28)",
                flexShrink: 0,
              }}
            />
            <Typography
              variant="caption"
              noWrap
              sx={{
                color: darkSidebar
                  ? "rgba(226, 232, 240, 0.78)"
                  : "text.secondary",
                fontSize: "0.72rem",
              }}
            >
              {online ? "Sistema operativo" : "Modo sin conexión"}
            </Typography>
          </Stack>
        </Box>
      )}
    </Box>
  );
}

SelectContent.propTypes = {
  collapsed: PropTypes.bool,
  darkSidebar: PropTypes.bool,
};
