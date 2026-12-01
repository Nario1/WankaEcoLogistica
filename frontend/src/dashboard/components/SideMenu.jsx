import { useEffect, useState } from "react";
import Avatar from "@mui/material/Avatar";
import MuiDrawer, { drawerClasses } from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import PropTypes from "prop-types";
import SelectContent from "./SelectContent";
import MenuContent from "./MenuContent";

const EXPANDED_WIDTH = 264;
const COLLAPSED_WIDTH = 78;
const SIDEBAR_STORAGE_KEY = "wanka-sidebar-collapsed";

const ROLE_LABELS = {
  ADMIN: "Administrador",
  OPERATOR: "Operador",
  DRIVER: "Conductor",
  AUDITOR: "Auditor",
};

function initials(name) {
  return String(name || "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function SideMenu({ selected, onSelect, user, onLogout }) {
  const [collapsed, setCollapsed] = useState(
    () => globalThis.localStorage?.getItem(SIDEBAR_STORAGE_KEY) === "1",
  );

  useEffect(() => {
    globalThis.localStorage?.setItem(
      SIDEBAR_STORAGE_KEY,
      collapsed ? "1" : "0",
    );
  }, [collapsed]);

  const width = collapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH;

  return (
    <MuiDrawer
      variant="permanent"
      sx={{
        width,
        flexShrink: 0,
        display: { xs: "none", md: "block" },
        transition: "width 200ms cubic-bezier(0.2, 0, 0, 1)",
        [`& .${drawerClasses.paper}`]: {
          width,
          boxSizing: "border-box",
          overflowX: "hidden",
          transition: "width 200ms cubic-bezier(0.2, 0, 0, 1)",
          backgroundColor: "#142D45",
          color: "#F1F5F9",
          borderRight: "1px solid rgba(255, 255, 255, 0.08)",
        },
      }}
    >
      <Stack
        direction="row"
        sx={{
          px: collapsed ? 1.25 : 2,
          py: 1.75,
          alignItems: "center",
          justifyContent: collapsed ? "center" : "space-between",
          gap: 1,
        }}
      >
        <SelectContent collapsed={collapsed} darkSidebar />
        {!collapsed && (
          <Tooltip title="Contraer menú">
            <IconButton
              size="small"
              aria-label="Contraer menú lateral"
              onClick={() => setCollapsed(true)}
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.08)",
                borderColor: "rgba(255, 255, 255, 0.14)",
                color: "#E2E8F0",
                "&:hover": {
                  bgcolor: "rgba(22, 163, 106, 0.25)",
                  borderColor: "#16A36A",
                  color: "#FFFFFF",
                },
              }}
            >
              <ChevronLeftRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}
      </Stack>

      {collapsed && (
        <Stack sx={{ alignItems: "center", pb: 1 }}>
          <Tooltip title="Expandir menú" placement="right">
            <IconButton
              size="small"
              aria-label="Expandir menú lateral"
              onClick={() => setCollapsed(false)}
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.08)",
                borderColor: "rgba(255, 255, 255, 0.14)",
                color: "#E2E8F0",
                "&:hover": {
                  bgcolor: "rgba(22, 163, 106, 0.25)",
                  borderColor: "#16A36A",
                  color: "#FFFFFF",
                },
              }}
            >
              <ChevronRightRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      )}

      <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.1)" }} />

      <Box
        sx={{
          overflowY: "auto",
          overflowX: "hidden",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <MenuContent
          selected={selected}
          onSelect={onSelect}
          role={user.role}
          collapsed={collapsed}
          darkSidebar
        />
      </Box>

      <Box
        sx={{
          p: collapsed ? 1 : 1.5,
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <Stack
          direction={collapsed ? "column" : "row"}
          sx={{
            p: collapsed ? 1 : 1.25,
            gap: 1.25,
            alignItems: "center",
            borderRadius: 2.5,
            bgcolor: "rgba(255, 255, 255, 0.06)",
          }}
        >
          <Tooltip
            title={
              collapsed
                ? `${user.name} · ${ROLE_LABELS[user.role] ?? user.role}`
                : ""
            }
            placement="right"
          >
            <Avatar
              alt={user.name}
              sx={{
                width: 36,
                height: 36,
                bgcolor: "#16A36A",
                color: "#FFFFFF",
                fontSize: 13,
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {initials(user.name)}
            </Avatar>
          </Tooltip>

          {!collapsed && (
            <Box sx={{ minWidth: 0, mr: "auto" }}>
              <Typography
                variant="body2"
                noWrap
                sx={{
                  fontWeight: 600,
                  color: "#FFFFFF",
                  lineHeight: "17px",
                }}
              >
                {user.name}
              </Typography>
              <Typography
                variant="caption"
                noWrap
                sx={{
                  color: "rgba(226, 232, 240, 0.72)",
                  display: "block",
                  fontSize: "0.7rem",
                }}
              >
                {user.email}
              </Typography>
              <Chip
                size="small"
                label={ROLE_LABELS[user.role] ?? user.role}
                sx={{
                  mt: 0.6,
                  height: 19,
                  bgcolor: "rgba(22, 163, 106, 0.22)",
                  borderColor: "rgba(22, 163, 106, 0.45)",
                  "& .MuiChip-label": {
                    color: "#9BE2BE",
                    fontSize: "0.65rem",
                    px: 1,
                  },
                }}
              />
            </Box>
          )}

          <Tooltip
            title="Cerrar sesión"
            placement={collapsed ? "right" : "top"}
          >
            <IconButton
              size="small"
              onClick={onLogout}
              aria-label="Cerrar sesión"
              sx={{
                flexShrink: 0,
                bgcolor: "rgba(255, 255, 255, 0.08)",
                borderColor: "rgba(255, 255, 255, 0.14)",
                color: "#E2E8F0",
                "&:hover": {
                  bgcolor: "rgba(220, 38, 38, 0.25)",
                  borderColor: "#EF4444",
                  color: "#FFFFFF",
                },
              }}
            >
              <LogoutRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      </Box>
    </MuiDrawer>
  );
}

SideMenu.propTypes = {
  selected: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
  user: PropTypes.object.isRequired,
  onLogout: PropTypes.func.isRequired,
};
