import { createRouter } from "@tanstack/react-router";

import { route as rootRoute } from "./routes/__root";
import { indexRoute } from "./routes";
import { dashboardRoute } from "./routes/dashboard";
import { dashboardIndexRoute } from "./routes/dashboard.index";
import { dashboardCreateRoute } from "./routes/dashboard.create";

const dashboardRouteTree = dashboardRoute.addChildren([
  dashboardIndexRoute,
  dashboardCreateRoute,
]);

const routeTree = rootRoute.addChildren([indexRoute, dashboardRouteTree]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
