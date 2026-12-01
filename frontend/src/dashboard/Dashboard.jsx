import { lazy, Suspense, useEffect, useState } from "react";
import { alpha } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import CircularProgress from "@mui/material/CircularProgress";
import AppNavbar from "./components/AppNavbar";
import Header from "./components/Header";
import SideMenu from "./components/SideMenu";
import { useAuth } from "../auth/AuthContext";
import AppTheme from "../shared-theme/AppTheme";

const OverviewPage = lazy(() => import("../features/overview/OverviewPage"));
const OrdersPage = lazy(() => import("../features/orders/OrdersPage"));
const VehiclesPage = lazy(() => import("../features/vehicles/VehiclesPage"));
const DriversPage = lazy(() => import("../features/drivers/DriversPage"));
const RoutesPage = lazy(() => import("../features/routes/RoutesPage"));
const IndicatorsPage = lazy(
  () => import("../features/indicators/IndicatorsPage"),
);
const DriverRoutePage = lazy(() => import("../features/field/DriverRoutePage"));

const PAGE_STORAGE_KEY = "wanka-page";

export default function Dashboard(props) {
  const [page, setPage] = useState(
    () => sessionStorage.getItem(PAGE_STORAGE_KEY) || "overview",
  );
  const { session, logout } = useAuth();
  useEffect(() => {
    sessionStorage.setItem(PAGE_STORAGE_KEY, page);
  }, [page]);
  const pages = {
    overview: {
      label: "Dashboard",
      component: <OverviewPage onNavigate={setPage} />,
    },
    orders: { label: "Pedidos", component: <OrdersPage /> },
    vehicles: { label: "Vehículos", component: <VehiclesPage /> },
    drivers: { label: "Conductores", component: <DriversPage /> },
    routes: { label: "Planificación de rutas", component: <RoutesPage /> },
    indicators: {
      label: "Indicadores de sostenibilidad",
      component: <IndicatorsPage />,
    },
    field: { label: "Mi ruta", component: <DriverRoutePage /> },
  };
  const activePage = pages[page] ?? pages.overview;
  return (
    <AppTheme {...props}>
      <CssBaseline enableColorScheme />
      <Box sx={{ display: "flex" }}>
        <SideMenu
          selected={page}
          onSelect={setPage}
          user={session.user}
          onLogout={logout}
        />
        <AppNavbar
          selected={page}
          onSelect={setPage}
          user={session.user}
          onLogout={logout}
        />
        {/* Main content */}
        <Box
          component="main"
          sx={(theme) => ({
            flexGrow: 1,
            minWidth: 0,
            minHeight: "100dvh",
            backgroundColor: theme.vars
              ? `rgba(${theme.vars.palette.background.defaultChannel} / 1)`
              : alpha(theme.palette.background.default, 1),
            backgroundImage: `radial-gradient(circle at 80% 0%, ${alpha(
              theme.palette.primary.main,
              0.05,
            )} 0%, transparent 45%)`,
            overflow: "auto",
          })}
        >
          <Header page={activePage.label} />
          <Stack
            spacing={2.5}
            sx={{
              alignItems: "center",
              width: "100%",
              maxWidth: 1600,
              mx: "auto",
              px: { xs: 2, sm: 3, lg: 4 },
              py: { xs: 2.5, md: 3 },
              pb: 6,
              mt: { xs: "64px", md: 0 },
            }}
          >
            <Suspense
              fallback={
                <Stack sx={{ py: 8, alignItems: "center" }}>
                  <CircularProgress aria-label="Cargando módulo" />
                </Stack>
              }
            >
              {activePage.component}
            </Suspense>
          </Stack>
        </Box>
      </Box>
    </AppTheme>
  );
}
