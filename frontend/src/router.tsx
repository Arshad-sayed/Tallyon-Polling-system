import { createRouter } from "@tanstack/react-router";

import { route as rootRoute } from "./routes/__root";
import { indexRoute } from "./routes";
import { dashboardRoute } from "./routes/dashboard";
import { dashboardIndexRoute } from "./routes/dashboard.index";
import { dashboardCreateRoute } from "./routes/dashboard.create";
import { dashboardPollRoute } from "./routes/dashboard.polls.$pollId";
import { pollsRoute } from "./routes/polls";
import { participantPollRoute } from "./routes/polls.$pollSlug";

const dashboardRouteTree = dashboardRoute.addChildren([
  dashboardIndexRoute,
  dashboardCreateRoute,
  dashboardPollRoute,
]);

const pollsRouteTree = pollsRoute.addChildren([participantPollRoute]);

const routeTree = rootRoute.addChildren([
  indexRoute,
  dashboardRouteTree,
  pollsRouteTree,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
