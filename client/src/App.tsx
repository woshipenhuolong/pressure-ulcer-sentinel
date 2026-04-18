import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import EventLog from "./pages/EventLog";
import ShiftReport from "./pages/ShiftReport";
import Alerts from "./pages/Alerts";
import FamilyView from "./pages/FamilyView";
import Statistics from "./pages/Statistics";
import Layout from "./components/Layout";
import { useEffect } from "react";

function ProtectedRoute({ component: Component, roles }: { component: React.ComponentType; roles?: string[] }) {
  const { currentUser, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation('/');
    }
  }, [isAuthenticated, setLocation]);

  if (!isAuthenticated) return null;
  if (roles && currentUser && !roles.includes(currentUser.role)) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-full p-8">
          <div className="text-center">
            <div className="text-4xl mb-4">🔒</div>
            <h2 className="text-lg font-semibold text-foreground mb-2">权限不足</h2>
            <p className="text-muted-foreground text-sm">您的角色无法访问此功能</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Component />
    </Layout>
  );
}

function Router() {
  const { isAuthenticated, currentUser } = useAuth();
  const [location, setLocation] = useLocation();

  useEffect(() => {
    if (isAuthenticated && location === '/') {
      if (currentUser?.role === 'family') {
        setLocation('/family');
      } else {
        setLocation('/dashboard');
      }
    }
  }, [isAuthenticated, location, currentUser, setLocation]);

  return (
    <Switch>
      <Route path="/" component={Login} />
      <Route path="/dashboard">
        <ProtectedRoute component={Dashboard} roles={['nurse', 'supervisor', 'manager']} />
      </Route>
      <Route path="/events">
        <ProtectedRoute component={EventLog} roles={['nurse', 'supervisor', 'manager']} />
      </Route>
      <Route path="/shift-report">
        <ProtectedRoute component={ShiftReport} roles={['supervisor', 'manager']} />
      </Route>
      <Route path="/alerts">
        <ProtectedRoute component={Alerts} roles={['supervisor', 'manager']} />
      </Route>
      <Route path="/family">
        <ProtectedRoute component={FamilyView} roles={['family']} />
      </Route>
      <Route path="/statistics">
        <ProtectedRoute component={Statistics} roles={['manager']} />
      </Route>
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <AuthProvider>
          <TooltipProvider>
            <Toaster position="top-right" />
            <Router />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
