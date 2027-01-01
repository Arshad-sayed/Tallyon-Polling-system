import { useEffect, useState } from "react";
import { PanelRightClose, PanelRightOpen } from "lucide-react";
import { useReducedMotion } from "motion/react";

import { BlurFade } from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";
import {
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import type { PollParticipant } from "./types";

const reducedMotionRowVariant = {
  hidden: { y: 0 },
  visible: { y: 0 },
};

interface ParticipantsTriggerProps {
  className?: string;
}

export function ParticipantsTrigger({ className }: ParticipantsTriggerProps) {
  return (
    <SheetTrigger
      render={
        <Button
          type="button"
          variant="outline"
          className={cn(
            "h-10 shrink-0 rounded-xl px-3.5 text-sm",
            className,
          )}
        />
      }
    >
      <PanelRightOpen aria-hidden="true" className="size-4" />
      Participants
    </SheetTrigger>
  );
}

function useIsDarkTheme() {
  const [isDark, setIsDark] = useState(
    () =>
      document
        .getElementById("root")
        ?.firstElementChild?.classList.contains("dark") ?? false,
  );

  useEffect(() => {
    const target = document.getElementById("root")?.firstElementChild;
    if (!target) return;

    const updateTheme = () => setIsDark(target.classList.contains("dark"));
    updateTheme();

    const observer = new MutationObserver(updateTheme);
    observer.observe(target, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return isDark;
}

interface ParticipantsSheetProps {
  participants: PollParticipant[];
}

function ParticipantsSheet({ participants }: ParticipantsSheetProps) {
  const isDark = useIsDarkTheme();
  const prefersReducedMotion = useReducedMotion();

  return (
    <SheetContent
      side="right"
      showCloseButton={false}
      className={cn(
        "h-dvh gap-0 border-l border-border bg-card p-0 text-card-foreground data-[side=right]:h-dvh data-[side=right]:w-full data-[side=right]:sm:w-[360px]",
        isDark && "dark",
      )}
    >
      <SheetHeader className="flex shrink-0 flex-row items-center justify-between gap-3 border-b border-border px-5 py-4">
        <SheetTitle className="min-w-0 font-heading text-base font-semibold tracking-tight text-foreground">
          Participants
        </SheetTitle>

        <SheetClose
          render={
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Close participants"
              className="shrink-0 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
            />
          }
        >
          <PanelRightClose aria-hidden="true" className="size-4" />
        </SheetClose>
      </SheetHeader>

      <div
        data-lenis-prevent
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3"
      >
        {participants.length === 0 ? (
          <p className="px-2 py-10 text-center text-sm text-muted-foreground">
            No participants yet
          </p>
        ) : (
          <ul className="space-y-1">
            {participants.map((participant, index) => (
              <li key={participant.id}>
                <BlurFade
                  direction="left"
                  delay={Math.min(index, 8) * 0.04}
                  duration={0.3}
                  variant={
                    prefersReducedMotion
                      ? reducedMotionRowVariant
                      : undefined
                  }
                  className="flex items-center justify-between gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-muted/50"
                >
                  <span
                    title={participant.name}
                    className="min-w-0 flex-1 truncate text-sm font-medium text-foreground"
                  >
                    {participant.name}
                  </span>

                  <span
                    className={cn(
                      "inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[11px] font-medium",
                      participant.hasVoted
                        ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                        : "border-red-500/30 bg-red-50 text-red-700 dark:border-red-500/40 dark:bg-red-500/15 dark:text-red-300",
                    )}
                  >
                    {participant.hasVoted ? "Voted" : "Not voted"}
                  </span>
                </BlurFade>
              </li>
            ))}
          </ul>
        )}
      </div>
    </SheetContent>
  );
}

export default ParticipantsSheet;
