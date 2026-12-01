import { styled } from "@mui/material/styles";
import Avatar from "@mui/material/Avatar";
import MuiDrawer, { drawerClasses } from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import SelectContent from "./SelectContent";
import MenuContent from "./MenuContent";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import PropTypes from "prop-types";

const drawerWidth = 256;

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

const Drawer = styled(MuiDrawer)({
  width: drawerWidth,
  flexShrink: 0,
  boxSizing: "border-box",
  [`& .${drawerClasses.paper}`]: {
    width: drawerWidth,
    boxSizing: "border-box",
  },
});

export default function SideMenu({ selected, onSelect, user, onLogout }) {
  return (
    <Drawer
      variant="permanent"
      sx={{
        display: { xs: "none", md: "block" },
        [`& .${drawerClasses.paper}`]: {
          backgroundColor: "background.paper",
          borderRight: "1px solid",
          borderColor: "divider",
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          mt: "calc(var(--template-frame-height, 0px))",
          px: 2,
          py: 2,
        }}
      >
        <SelectContent />
      </Box>
      <Divider />
      <Box
        sx={{
          overflow: "auto",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <MenuContent selected={selected} onSelect={onSelect} role={user.role} />
      </Box>
      <Box sx={{ p: 1.5, borderTop: "1px solid", borderColor: "divider" }}>
        <Stack
          direction="row"
          sx={{
            p: 1.25,
            gap: 1.25,
            alignItems: "center",
            borderRadius: 2.5,
            bgcolor: "action.hover",
          }}
        >
          <Avatar
            alt={user.name}
            sx={{
              width: 36,
              height: 36,
              bgcolor: "primary.main",
              color: "primary.contrastText",
              fontSize: 13,
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {initials(user.name)}
          </Avatar>
          <Box sx={{ minWidth: 0, mr: "auto" }}>
            <Typography
              variant="body2"
              noWrap
              sx={{
                fontWeight: 600,
                lineHeight: "17px",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {user.name}
            </Typography>
            <Typography
              variant="caption"
              noWrap
              sx={{
                color: "text.secondary",
                display: "block",
                overflow: "hidden",
                textOverflow: "ellipsis",
                fontSize: "0.7rem",
              }}
            >
              {user.email}
            </Typography>
            <Chip
              size="small"
              color="primary"
              label={ROLE_LABELS[user.role] ?? user.role}
              sx={{
                mt: 0.6,
                height: 19,
                "& .MuiChip-label": { fontSize: "0.65rem", px: 1 },
              }}
            />
          </Box>
          <Tooltip title="Cerrar sesión">
            <IconButton
              size="small"
              onClick={onLogout}
              aria-label="Cerrar sesión"
              sx={{ flexShrink: 0 }}
            >
              <LogoutRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      </Box>
    </Drawer>
  );
}

SideMenu.propTypes = {
  selected: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
  user: PropTypes.object.isRequired,
  onLogout: PropTypes.func.isRequired,
};
