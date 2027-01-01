import { createRoute, redirect } from "@tanstack/react-router";
import { route as rootRoute } from "./__root";
import Dashboard from "@/components/admin-dashboard/Dashboard";

export const dashboardRoute = createRoute({
  beforeLoad: ({ context }) => {
    if (context.auth.isLoading) {
      return;
    }

    if (!context.auth.isAuthenticated) {
      throw redirect({
        to: "/",
      });
    }
  },

  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: Dashboard,
});
