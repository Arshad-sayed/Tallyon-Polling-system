import { createRoute, Outlet } from "@tanstack/react-router";
import { route as rootRoute } from "./__root";
import Dashboard from "@/components/admin-dashboard/Dashboard";

export const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <>
      <Dashboard />
      <Outlet />
    </>
  ),
});
