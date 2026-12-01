import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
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
    <Stack
      sx={{ flexGrow: 1, px: 1.25, py: 1.5, justifyContent: "space-between" }}
    >
      <BoxWithHeader>
        <List
          dense
          component="nav"
          aria-label="Navegación principal"
          sx={{ p: 0 }}
        >
          {mainListItems
            .filter((item) => item.roles.includes(role))
            .map((item) => (
              <ListItem key={item.id} disablePadding sx={{ display: "block" }}>
                <ListItemButton
                  selected={selected === item.id}
                  aria-current={selected === item.id ? "page" : undefined}
                  onClick={() => onSelect(item.id)}
                  sx={(theme) => ({
                    borderRadius: 2,
                    mb: 0.5,
                    py: 1,
                    px: 1.5,
                    "&&.Mui-selected": {
                      background: `linear-gradient(90deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
                      color: theme.palette.primary.contrastText,
                      boxShadow: `0 6px 14px -6px ${alpha(
                        theme.palette.primary.main,
                        0.6,
                      )}`,
                      "&:hover": {
                        background: `linear-gradient(90deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
                      },
                    },
                    "&&.Mui-selected .MuiListItemIcon-root": {
                      color: "inherit",
                    },
                    "&&.Mui-selected .MuiListItemText-primary": {
                      fontWeight: 600,
                    },
                  })}
                >
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.text} />
                </ListItemButton>
              </ListItem>
            ))}
        </List>
      </BoxWithHeader>
    </Stack>
  );
}

function BoxWithHeader({ children }) {
  return (
    <Stack spacing={1}>
      <Typography
        variant="caption"
        sx={{
          px: 1.5,
          color: "text.secondary",
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          fontSize: "0.68rem",
        }}
      >
        Operación
      </Typography>
      {children}
    </Stack>
  );
}

BoxWithHeader.propTypes = {
  children: PropTypes.node.isRequired,
};

MenuContent.propTypes = {
  selected: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
  role: PropTypes.string.isRequired,
};
