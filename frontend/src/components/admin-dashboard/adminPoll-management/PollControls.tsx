import { Loader2, Play, Square } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { PollAction } from "./useAdminPoll";
import type { PollStatus } from "./types";

interface PollControlsProps {
  status: PollStatus;
  pendingAction: PollAction | null;
  actionError: string | null;
  onStart: () => void;
  onEnd: () => void;
}

function PollControls({
  status,
  pendingAction,
  actionError,
  onStart,
  onEnd,
}: PollControlsProps) {
  return (
    <section
      aria-label="Poll controls"
      className="rounded-xl border border-border bg-card p-5 text-card-foreground shadow-[0_3px_6px_-4px_rgba(15,23,42,0.16)] dark:shadow-[0_3px_6px_-4px_rgba(0,0,0,0.5)]"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
        <Button
          type="button"
          onClick={onStart}
          disabled={status !== "pending" || pendingAction !== null}
          className="h-11 rounded-xl text-sm font-medium"
        >
          {pendingAction === "start" ? (
            <Loader2
              aria-hidden="true"
              className="size-4 animate-spin motion-reduce:animate-none"
            />
          ) : (
            <Play aria-hidden="true" className="size-4" />
          )}
          Start Poll
        </Button>

        <Button
          type="button"
          variant="destructive"
          onClick={onEnd}
          disabled={status !== "active" || pendingAction !== null}
          className="h-11 rounded-xl text-sm font-medium"
        >
          {pendingAction === "stop" ? (
            <Loader2
              aria-hidden="true"
              className="size-4 animate-spin motion-reduce:animate-none"
            />
          ) : (
            <Square aria-hidden="true" className="size-4" />
          )}
          End Poll
        </Button>
      </div>

      {actionError && (
        <p role="alert" className="mt-3 text-xs text-destructive">
          {actionError}
        </p>
      )}
    </section>
  );
}

export default PollControls;
