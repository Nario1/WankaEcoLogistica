import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import PeopleRoundedIcon from "@mui/icons-material/PeopleRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import RouteRoundedIcon from "@mui/icons-material/RouteRounded";
import MapRoundedIcon from "@mui/icons-material/MapRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import PropTypes from "prop-types";

const mainListItems = [
  {
    id: "overview",
    text: "Inicio",
    icon: <HomeRoundedIcon />,
    roles: ["ADMIN", "OPERATOR", "DRIVER", "AUDITOR"],
  },
  {
    id: "orders",
    text: "Pedidos",
    icon: <AssignmentRoundedIcon />,
    roles: ["ADMIN", "OPERATOR", "AUDITOR"],
  },
  {
    id: "vehicles",
    text: "Vehículos",
    icon: <LocalShippingRoundedIcon />,
    roles: ["ADMIN", "OPERATOR", "AUDITOR"],
  },
  {
    id: "drivers",
    text: "Conductores",
    icon: <PeopleRoundedIcon />,
    roles: ["ADMIN", "OPERATOR"],
  },
  {
    id: "routes",
    text: "Rutas",
    icon: <RouteRoundedIcon />,
    roles: ["ADMIN", "OPERATOR"],
  },
  {
    id: "indicators",
    text: "Indicadores",
    icon: <InsightsRoundedIcon />,
    roles: ["ADMIN", "OPERATOR", "AUDITOR"],
  },
  {
    id: "field",
    text: "Mi ruta",
    icon: <MapRoundedIcon />,
    roles: ["DRIVER"],
  },
];

export default function MenuContent({
  selected,
  onSelect,
  role,
  collapsed = false,
  darkSidebar = true,
}) {
  const visibleItems = mainListItems.filter((item) =>
    item.roles.includes(role),
  );

  return (
    <Stack
      sx={{
        flexGrow: 1,
        px: collapsed ? 1 : 1.5,
        py: 1.5,
        justifyContent: "space-between",
      }}
    >
      <Stack spacing={1}>
        {!collapsed && (
          <Typography
            variant="caption"
            sx={{
              px: 1.5,
              color: darkSidebar
                ? "rgba(226, 232, 240, 0.6)"
                : "text.secondary",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontSize: "0.68rem",
            }}
          >
            Navegación
          </Typography>
        )}
        <List
          dense
          component="nav"
          aria-label="Navegación principal"
          sx={{ p: 0 }}
        >
          {visibleItems.map((item) => {
            const active = selected === item.id;
            const button = (
              <ListItemButton
                selected={active}
                aria-current={active ? "page" : undefined}
                aria-label={item.text}
                onClick={() => onSelect(item.id)}
                sx={{
                  borderRadius: 2.5,
                  mb: 0.5,
                  py: 1,
                  px: collapsed ? 0 : 1.5,
                  justifyContent: collapsed ? "center" : "flex-start",
                  minHeight: 42,
                  color: darkSidebar
                    ? "rgba(241, 245, 249, 0.84)"
                    : "text.primary",
                  transition:
                    "background-color 160ms ease, color 160ms ease, transform 140ms ease",
                  "&:hover": {
                    bgcolor: darkSidebar
                      ? "rgba(255, 255, 255, 0.08)"
                      : "action.hover",
                    color: darkSidebar ? "#FFFFFF" : "text.primary",
                  },
                  "&&.Mui-selected": {
                    bgcolor: "#E8F7EF",
                    color: "#087443",
                    boxShadow: "0 4px 12px -4px rgba(8, 116, 67, 0.25)",
                    "&:hover": {
                      bgcolor: "#CCF0DC",
                    },
                  },
                  "&&.Mui-selected .MuiListItemIcon-root": {
                    color: "#087443",
                  },
                  "&&.Mui-selected .MuiListItemText-primary": {
                    fontWeight: 700,
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: active
                      ? "#087443"
                      : darkSidebar
                        ? "rgba(226, 232, 240, 0.78)"
                        : "text.secondary",
                    justifyContent: "center",
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                {!collapsed && <ListItemText primary={item.text} />}
              </ListItemButton>
            );

            return (
              <ListItem key={item.id} disablePadding sx={{ display: "block" }}>
                {collapsed ? (
                  <Tooltip title={item.text} placement="right" arrow>
                    {button}
                  </Tooltip>
                ) : (
                  button
                )}
              </ListItem>
            );
          })}
        </List>
      </Stack>
    </Stack>
  );
}

MenuContent.propTypes = {
  selected: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
  role: PropTypes.string.isRequired,
  collapsed: PropTypes.bool,
  darkSidebar: PropTypes.bool,
};
