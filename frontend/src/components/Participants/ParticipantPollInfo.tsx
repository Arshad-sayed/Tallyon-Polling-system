import { Check } from "lucide-react";

import { cn } from "@/lib/utils";
import type {
  AdminPoll,
  PollStatus,
} from "@/components/admin-dashboard/adminPoll-management/types";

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

interface ParticipantPollInfoProps {
  poll: AdminPoll;
  selectedOptionId: string | null;
  onVote: (optionId: string) => void;
}

function ParticipantPollInfo({
  poll,
  selectedOptionId,
  onVote,
}: ParticipantPollInfoProps) {
  const hasVoted = selectedOptionId !== null;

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

      <ul className="mt-5 space-y-3">
        {poll.options.map((option) => {
          const isSelected = selectedOptionId === option.id;

          return (
            <li key={option.id}>
              <button
                type="button"
                disabled={hasVoted}
                aria-pressed={isSelected}
                onClick={() => onVote(option.id)}
                className={cn(
                  "-mx-3 block w-[calc(100%+1.5rem)] cursor-pointer rounded-lg border px-3 py-2.5 text-left transition-[background-color,border-color,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default motion-reduce:transition-none",
                  isSelected
                    ? "border-[#2563EB]/50 bg-[#2563EB]/10"
                    : "border-transparent enabled:hover:border-border enabled:hover:bg-muted/50",
                  hasVoted && !isSelected && "opacity-60",
                )}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="min-w-0 text-sm font-medium break-words text-foreground">
                    {option.text}
                  </span>

                  {isSelected && (
                    <Check
                      aria-hidden="true"
                      className="size-4 shrink-0 text-[#2563EB]"
                    />
                  )}
                </span>

                <span
                  aria-hidden="true"
                  className="relative mt-2 flex h-10 w-full shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted"
                >
                  <span
                    className="absolute inset-y-0 left-0 block rounded-lg bg-[#2563EB] transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                    style={{ width: isSelected ? "100%" : "0%" }}
                  />
                  <span
                    className={cn(
                      "relative z-10 text-xs font-medium",
                      isSelected ? "text-white" : "text-foreground",
                    )}
                  >
                    Vote
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default ParticipantPollInfo;
