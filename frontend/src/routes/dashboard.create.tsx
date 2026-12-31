import { createRoute } from "@tanstack/react-router";
import { dashboardRoute } from "./dashboard";
import PollForm from "@/components/admin-dashboard/create/PollForm";

export const dashboardCreateRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: "/create",
  component: PollForm,
});
