import { createRootRoute, Outlet } from "@tanstack/react-router";

export const route = createRootRoute({
  component: () => <Outlet />,
});

