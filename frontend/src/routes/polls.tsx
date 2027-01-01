import { createRoute } from "@tanstack/react-router";

import Dashboard from "@/components/admin-dashboard/Dashboard";
import { route as rootRoute } from "./__root";

export const pollsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/polls",
  component: Dashboard,
});
