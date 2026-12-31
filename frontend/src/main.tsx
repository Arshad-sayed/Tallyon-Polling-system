import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "./router.tsx";

import "./index.css";
import "./lib/transitions-ui-generation/ui-generation.css";
import "./lib/transitions-ui-generation/text-image-generation.css";
import App from "./App.tsx";
import SmoothScroll from "./components/SmoothScroll";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SmoothScroll>
      <RouterProvider router={router} />
    </SmoothScroll>
  </StrictMode>,
);
