import { cn } from "@/lib/utils";
import type { AdminPoll, PollStatus } from "./types";

const statusStyles: Record<PollStatus, string> = {
  active:
    "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  completed: "border-border bg-muted/60 text-muted-foreground",
  pending:
    "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-400",
};

const statusLabels: Record<PollStatus, string> = {
  active: "Active",
  completed: "Completed",
  pending: "Pending",
};

function StatusBadge({ status }: { status: PollStatus }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        statusStyles[status],
      )}
    >
      {statusLabels[status]}
    </span>
  );
}

interface PollInfoProps {
  poll: AdminPoll;
}

function PollInfo({ poll }: PollInfoProps) {
  return (
    <section
      aria-label="Poll information"
      className="min-w-0 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-[0_3px_6px_-4px_rgba(15,23,42,0.16)] sm:p-6 dark:shadow-[0_3px_6px_-4px_rgba(0,0,0,0.5)]"
    >
      <div className="flex justify-end">
        <StatusBadge status={poll.status} />
      </div>

      <h2 className="mt-5 text-center font-heading text-2xl leading-snug font-semibold tracking-tight break-words text-foreground sm:text-[28px]">
        {poll.question}
      </h2>

      <ul className="mt-7 space-y-6">
        {poll.options.map((option) => {
          const percentage =
            poll.totalVotes === 0
              ? 0
              : Math.min(100, Math.max(0, option.percentage));

          return (
            <li
              key={option.id}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-3 md:items-center md:gap-x-6"
            >
              <span className="min-w-0 text-sm font-medium break-words text-foreground">
                {option.text}
              </span>
              <span className="inline-flex shrink-0 items-center gap-2 text-sm text-muted-foreground tabular-nums md:col-start-2 md:row-start-2 md:h-2 md:justify-end md:self-center md:whitespace-nowrap">
                <span className="font-semibold text-foreground">
                  {percentage.toFixed(1)}%
                </span>
                <span>
                  <span className="font-semibold text-[#2563EB]">
                    {option.votes.toLocaleString()}
                  </span>{" "}
                  {option.votes === 1 ? "vote" : "votes"}
                </span>
              </span>

              <div
                role="progressbar"
                aria-label={`${option.text} votes`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(percentage)}
                className="col-span-2 h-2 overflow-hidden rounded-full bg-muted md:col-span-1 md:col-start-1 md:row-start-2"
              >
                <div
                  className="h-full origin-left rounded-full bg-[#2563EB] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  style={{
                    transform: `scaleX(${percentage / 100})`,
                  }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default PollInfo;
