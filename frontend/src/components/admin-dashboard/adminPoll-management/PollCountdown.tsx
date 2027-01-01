import { Clock3 } from "lucide-react";

import type { PollStatus } from "./types";

interface PollCountdownProps {
  status: PollStatus;
  remainingSeconds: number;
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function TimeUnit({ value, unit }: { value: string; unit: string }) {
  return (
    <div className="flex min-w-[76px] flex-col items-center rounded-lg border border-border bg-background/60 px-4 py-3">
      <span className="font-heading text-4xl leading-none font-semibold tracking-tight text-foreground tabular-nums sm:text-[42px]">
        {value}
      </span>
      <span className="mt-1.5 text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
        {unit}
      </span>
    </div>
  );
}

function PollCountdown({ status, remainingSeconds }: PollCountdownProps) {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  return (
    <section
      aria-label="Poll countdown"
      className="rounded-xl border border-border bg-card p-5 text-card-foreground shadow-[0_3px_6px_-4px_rgba(15,23,42,0.16)] dark:shadow-[0_3px_6px_-4px_rgba(0,0,0,0.5)]"
    >
      <div className="flex items-center gap-2 text-muted-foreground">
        <Clock3 aria-hidden="true" className="size-4" />
        <h2 className="text-sm font-medium">Countdown</h2>
      </div>

      {status === "pending" && (
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Poll hasn&apos;t started yet. Please wait.
        </p>
      )}

      {status === "active" && (
        <div
          role="timer"
          aria-label={`${minutes} minutes ${seconds} seconds remaining`}
          className="mt-4 flex items-start justify-center gap-2"
        >
          <TimeUnit value={pad(minutes)} unit="min" />
          <span
            aria-hidden="true"
            className="pt-2.5 font-heading text-3xl font-semibold text-muted-foreground"
          >
            :
          </span>
          <TimeUnit value={pad(seconds)} unit="sec" />
        </div>
      )}

      {status === "completed" && (
        <p className="mt-4 font-heading text-2xl font-semibold tracking-tight text-foreground">
          Poll ended
        </p>
      )}
    </section>
  );
}

export default PollCountdown;
