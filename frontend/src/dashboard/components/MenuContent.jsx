import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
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
    text: "Dashboard",
    icon: <DashboardRoundedIcon />,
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

export default function MenuContent({ selected, onSelect, role }) {
  return (
    <Stack sx={{ flexGrow: 1, p: 1, justifyContent: "space-between" }}>
      <List dense component="nav" aria-label="Navegación principal">
        {mainListItems
          .filter((item) => item.roles.includes(role))
          .map((item) => (
            <ListItem key={item.id} disablePadding sx={{ display: "block" }}>
              <ListItemButton
                selected={selected === item.id}
                aria-current={selected === item.id ? "page" : undefined}
                onClick={() => onSelect(item.id)}
                sx={{
                  borderRadius: 1.5,
                  mb: 0.5,
                  "&&.Mui-selected": {
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    "&:hover": { bgcolor: "primary.dark" },
                  },
                  "&&.Mui-selected .MuiListItemIcon-root": {
                    color: "inherit",
                  },
                }}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
      </List>
    </Stack>
  );
}

MenuContent.propTypes = {
  selected: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
  role: PropTypes.string.isRequired,
};
