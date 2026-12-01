import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { alpha } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Fade from "@mui/material/Fade";
import Stack from "@mui/material/Stack";
import AppNavbar from "./components/AppNavbar";
import Header from "./components/Header";
import SideMenu from "./components/SideMenu";
import { useAuth } from "../auth/AuthContext";
import { DashboardSkeleton } from "../features/shared/LoadingSkeletons";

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

export default function Dashboard() {
  const [page, setPage] = useState(
    () => sessionStorage.getItem(PAGE_STORAGE_KEY) || "overview",
  );
  const [intent, setIntent] = useState(null);
  const { session, logout } = useAuth();

  useEffect(() => {
    sessionStorage.setItem(PAGE_STORAGE_KEY, page);
  }, [page]);

  const navigate = useCallback((nextPage, nextIntent = null) => {
    setIntent(
      nextIntent ? { page: nextPage, ...nextIntent, seq: Date.now() } : null,
    );
    setPage(nextPage);
  }, []);

  const clearIntent = useCallback(() => {
    setIntent(null);
  }, []);

  const pages = {
    overview: {
      label: "Centro de operaciones",
      component: <OverviewPage onNavigate={navigate} />,
    },
    orders: {
      label: "Pedidos",
      component: (
        <OrdersPage
          autoCreate={intent?.page === "orders" && intent?.create}
          onIntentHandled={clearIntent}
        />
      ),
    },
    vehicles: {
      label: "Vehículos",
      component: (
        <VehiclesPage
          autoCreate={intent?.page === "vehicles" && intent?.create}
          onIntentHandled={clearIntent}
        />
      ),
    },
    drivers: {
      label: "Conductores",
      component: (
        <DriversPage
          autoCreate={intent?.page === "drivers" && intent?.create}
          onIntentHandled={clearIntent}
        />
      ),
    },
    routes: {
      label: "Planificación de rutas",
      component: (
        <RoutesPage
          autoCreate={intent?.page === "routes" && intent?.create}
          onIntentHandled={clearIntent}
        />
      ),
    },
    indicators: {
      label: "Indicadores de sostenibilidad",
      component: <IndicatorsPage />,
    },
    field: { label: "Mi ruta", component: <DriverRoutePage /> },
  };
  const activePage = pages[page] ?? pages.overview;

  return (
    <Box sx={{ display: "flex" }}>
      <SideMenu
        selected={page}
        onSelect={(next) => navigate(next)}
        user={session.user}
        onLogout={logout}
      />
      <AppNavbar
        selected={page}
        onSelect={(next) => navigate(next)}
        user={session.user}
        onLogout={logout}
      />
      <Box
        component="main"
        sx={(theme) => ({
          flexGrow: 1,
          minWidth: 0,
          minHeight: "100dvh",
          backgroundColor: theme.vars
            ? `rgba(${theme.vars.palette.background.defaultChannel} / 1)`
            : alpha(theme.palette.background.default, 1),
          backgroundImage: `radial-gradient(circle at 85% 0%, ${alpha(
            theme.palette.primary.main,
            0.05,
          )} 0%, transparent 45%)`,
          overflowX: "hidden",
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
          <Suspense fallback={<DashboardSkeleton />}>
            <Fade in key={page} timeout={220}>
              <Box sx={{ width: "100%" }}>{activePage.component}</Box>
            </Fade>
          </Suspense>
        </Stack>
      </Box>
    </Box>
  );
}
