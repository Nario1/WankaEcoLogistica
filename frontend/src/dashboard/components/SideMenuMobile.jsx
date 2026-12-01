import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Drawer, { drawerClasses } from "@mui/material/Drawer";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import MenuContent from "./MenuContent";
import SelectContent from "./SelectContent";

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

function SideMenuMobile({
  open,
  toggleDrawer,
  selected,
  onSelect,
  user,
  onLogout,
}) {
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={toggleDrawer(false)}
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        [`& .${drawerClasses.paper}`]: {
          backgroundImage: "none",
          backgroundColor: "#142D45",
          color: "#F1F5F9",
        },
      }}
    >
      <Stack
        sx={{
          width: { xs: "85dvw", sm: 320 },
          maxWidth: 320,
          height: "100%",
        }}
      >
        <Box sx={{ p: 2 }}>
          <SelectContent darkSidebar />
        </Box>
        <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.1)" }} />

        <Stack direction="row" sx={{ p: 2, gap: 1.5, alignItems: "center" }}>
          <Avatar
            alt={user.name}
            sx={{
              width: 38,
              height: 38,
              bgcolor: "#16A36A",
              color: "#FFFFFF",
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            {initials(user.name)}
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography
              component="p"
              variant="subtitle2"
              fontWeight={700}
              noWrap
              sx={{ color: "#FFFFFF" }}
            >
              {user.name}
            </Typography>
            <Typography
              variant="caption"
              noWrap
              sx={{ color: "rgba(226, 232, 240, 0.72)", display: "block" }}
            >
              {user.email}
            </Typography>
            <Chip
              size="small"
              label={ROLE_LABELS[user.role] ?? user.role}
              sx={{
                mt: 0.5,
                height: 19,
                bgcolor: "rgba(22, 163, 106, 0.22)",
                borderColor: "rgba(22, 163, 106, 0.45)",
                "& .MuiChip-label": { color: "#9BE2BE", fontSize: "0.65rem" },
              }}
            />
          </Box>
        </Stack>
        <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.1)" }} />
        <Stack sx={{ flexGrow: 1, overflowY: "auto" }}>
          <MenuContent
            selected={selected}
            onSelect={(page) => {
              onSelect(page);
              toggleDrawer(false)();
            }}
            role={user.role}
            darkSidebar
          />
        </Stack>
        <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.1)" }} />
        <Stack sx={{ p: 2 }}>
          <Button
            variant="outlined"
            color="error"
            fullWidth
            startIcon={<LogoutRoundedIcon />}
            onClick={onLogout}
            sx={{
              borderColor: "rgba(239, 68, 68, 0.55)",
              color: "#FCA5A5",
              bgcolor: "rgba(239, 68, 68, 0.1)",
              "&:hover": {
                bgcolor: "rgba(239, 68, 68, 0.2)",
                borderColor: "#EF4444",
                color: "#FFFFFF",
              },
            }}
          >
            Cerrar sesión
          </Button>
        </Stack>
      </Stack>
    </Drawer>
  );
}

SideMenuMobile.propTypes = {
  open: PropTypes.bool,
  toggleDrawer: PropTypes.func.isRequired,
  selected: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
  user: PropTypes.object.isRequired,
  onLogout: PropTypes.func.isRequired,
};

export default SideMenuMobile;
