import CssBaseline from "@mui/material/CssBaseline";
import { AuthProvider, useAuth } from "./auth/AuthContext";
import LoginPage from "./auth/LoginPage";
import Dashboard from "./dashboard/Dashboard";
import AppTheme from "./shared-theme/AppTheme";
import { NotificationProvider } from "./features/shared/NotificationProvider";

function Application() {
  const { session } = useAuth();
  return session ? <Dashboard /> : <LoginPage />;
}

export default function App() {
  return (
    <AppTheme>
      <CssBaseline enableColorScheme />
      <NotificationProvider>
        <AuthProvider>
          <Application />
        </AuthProvider>
      </NotificationProvider>
    </AppTheme>
  );
}
