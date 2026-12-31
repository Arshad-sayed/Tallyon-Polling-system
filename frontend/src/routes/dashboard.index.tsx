import { createRoute } from "@tanstack/react-router";
import { dashboardRoute } from "./dashboard";
import DashboardHome from "@/components/admin-dashboard/DashboardHome";

export const dashboardIndexRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: "/",
  component: DashboardHome,
});
