import { StrictMode, type ReactNode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";



import "./index.css";
import "./lib/transitions-ui-generation/ui-generation.css";
import "./lib/transitions-ui-generation/text-image-generation.css";
import SmoothScroll from "./components/SmoothScroll";
import {
  SoundEffects,
  useSoundMuted,
  useSoundVolume,
} from "./components/ui/sound.tsx";
import { SoundProvider } from "./lib/sound";
import { router } from "./router.tsx";
import { AuthProvider, useAuth } from "./auth/AuthContext.tsx";
import { NotificationViewport } from "./components/ui/notification-popup";

function BeuiSoundBridge({ children }: { children: ReactNode }) {
  const muted = useSoundMuted();
  const volume = useSoundVolume();

  return (
    <SoundProvider enabled={!muted} volume={volume}>
      {children}
    </SoundProvider>
  );
}

function AppRouter() {
  const auth = useAuth();

  useEffect(() => {
    router.invalidate();
  }, [auth.isAuthenticated, auth.isLoading]);



  return <RouterProvider router={router} context={{ auth }} />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SoundEffects>
      <BeuiSoundBridge>
        <SmoothScroll>
          <AuthProvider>
            <AppRouter />
            <NotificationViewport />
          </AuthProvider>
        </SmoothScroll>
      </BeuiSoundBridge>
    </SoundEffects>
  </StrictMode>,
);
