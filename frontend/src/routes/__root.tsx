import { Agentation } from "agentation";
import { createRootRoute, Outlet } from "@tanstack/react-router";

export const route = createRootRoute({
  component: () => (
    <>
      <Outlet />
      {import.meta.env.DEV && <Agentation />}
    </>
  ),
});
