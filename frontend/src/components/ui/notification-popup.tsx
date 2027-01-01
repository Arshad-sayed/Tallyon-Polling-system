"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AlertCircle, X } from "lucide-react";

import {
  subscribeNotifications,
  type AppNotification,
} from "@/lib/notifications";
import { cn } from "@/lib/utils";

const AUTO_DISMISS_MS = 5000;
const EXIT_DURATION_MS = 200;

export function NotificationViewport() {
  const [notification, setNotification] = useState<AppNotification | null>(
    null,
  );
  const [isVisible, setIsVisible] = useState(false);
  const autoDismissTimer = useRef<number | null>(null);
  const unmountTimer = useRef<number | null>(null);
  const enterFrame = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (autoDismissTimer.current !== null) {
      window.clearTimeout(autoDismissTimer.current);
      autoDismissTimer.current = null;
    }
    if (unmountTimer.current !== null) {
      window.clearTimeout(unmountTimer.current);
      unmountTimer.current = null;
    }
    if (enterFrame.current !== null) {
      window.cancelAnimationFrame(enterFrame.current);
      enterFrame.current = null;
    }
  }, []);

  const dismiss = useCallback(() => {
    clearTimers();
    setIsVisible(false);
    unmountTimer.current = window.setTimeout(() => {
      setNotification(null);
      unmountTimer.current = null;
    }, EXIT_DURATION_MS);
  }, [clearTimers]);

  useEffect(() => {
    const unsubscribe = subscribeNotifications((nextNotification) => {
      clearTimers();
      setNotification(nextNotification);
      setIsVisible(false);

      enterFrame.current = window.requestAnimationFrame(() => {
        enterFrame.current = window.requestAnimationFrame(() => {
          setIsVisible(true);
          enterFrame.current = null;
        });
      });

      autoDismissTimer.current = window.setTimeout(dismiss, AUTO_DISMISS_MS);
    });

    return () => {
      unsubscribe();
      clearTimers();
    };
  }, [clearTimers, dismiss]);

  if (typeof document === "undefined" || !notification) {
    return null;
  }

  return createPortal(
    <div className="pointer-events-none fixed inset-x-3 top-4 z-[100] flex justify-center sm:inset-x-auto sm:right-6 sm:top-6 sm:justify-end">
      <div
        role="alert"
        aria-live="assertive"
        className={cn(
          "pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-lg shadow-black/10 transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none sm:w-[380px]",
          isVisible
            ? "translate-y-0 opacity-100 sm:translate-x-0"
            : "-translate-y-2 opacity-0 sm:translate-x-2 sm:translate-y-0",
        )}
      >
        <AlertCircle
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 text-destructive"
        />
        <p className="min-w-0 flex-1 text-pretty break-words text-sm leading-relaxed">
          {notification.message}
        </p>
        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={dismiss}
          className="-m-1 inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 motion-reduce:transition-none"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </div>
    </div>,
    document.body,
  );
}
