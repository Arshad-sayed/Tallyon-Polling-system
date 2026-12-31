import { createRoute } from "@tanstack/react-router";

import { dashboardRoute } from "./dashboard";
import AdminPollManagement from "@/components/admin-dashboard/adminPoll-management/AdminPollManagement";

export const dashboardPollRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: "/polls/$pollId",
  component: AdminPollManagement,
});
