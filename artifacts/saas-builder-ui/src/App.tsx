import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import AuthPage from "@/pages/AuthPage";
import DashboardPage from "@/pages/DashboardPage";
import BuilderPage from "@/pages/BuilderPage";
import { useAuthStore } from "@/lib/store";

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: 1, staleTime: 30000 } } });

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { user } = useAuthStore();
  const [, navigate] = useLocation();
  useEffect(() => { if (!user) navigate("/auth"); }, [user]);
  if (!user) return null;
  return <Component />;
}

function Router() {
  const { user } = useAuthStore();
  const [, navigate] = useLocation();
  useEffect(() => {
    const path = window.location.pathname;
    if (!user && path !== "/auth") navigate("/auth");
    if (user && path === "/auth") navigate("/dashboard");
  }, []);

  return (
    <Switch>
      <Route path="/auth" component={AuthPage} />
      <Route path="/dashboard" component={() => <ProtectedRoute component={DashboardPage} />} />
      <Route path="/builder/:siteId" component={() => <ProtectedRoute component={BuilderPage} />} />
      <Route component={AuthPage} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Router />
      </WouterRouter>
    </QueryClientProvider>
  );
}
