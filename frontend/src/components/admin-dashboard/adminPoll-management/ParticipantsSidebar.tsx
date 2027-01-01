import { Users, X } from "lucide-react";

import { cn } from "@/lib/utils";
import type { PollParticipant } from "./types";

interface ParticipantsSidebarProps {
  open: boolean;
  onClose: () => void;
  participants: PollParticipant[];
  totalParticipants: number;
}

function participantInitial(name: string) {
  return name.trim().charAt(0).toUpperCase() || "?";
}

function ParticipantsSidebar({
  open,
  onClose,
  participants,
  totalParticipants,
}: ParticipantsSidebarProps) {
  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-40 bg-black/25 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <aside
        id="participants-sidebar"
        role="dialog"
        aria-modal="true"
        aria-label="Participants"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-[min(22rem,calc(100vw-2rem))] flex-col border-l border-border bg-card text-card-foreground shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <Users
              aria-hidden="true"
              className="size-4 text-muted-foreground"
            />
            <h2 className="font-heading text-base font-semibold tracking-tight text-foreground">
              Participants
            </h2>
            <span className="inline-flex min-w-6 items-center justify-center rounded-full border border-border bg-muted/60 px-1.5 py-0.5 text-xs font-medium text-muted-foreground tabular-nums">
              {totalParticipants}
            </span>
          </div>

          <button
            type="button"
            aria-label="Close participants"
            onClick={onClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
          {participants.length === 0 ? (
            <p className="px-2 py-10 text-center text-sm text-muted-foreground">
              No participants yet
            </p>
          ) : (
            <ul className="space-y-1">
              {participants.map((participant) => (
                <li
                  key={participant.id}
                  className="flex items-center justify-between gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-muted/50"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-xs font-semibold text-foreground"
                    >
                      {participantInitial(participant.name)}
                    </span>
                    <span className="truncate text-sm font-medium text-foreground">
                      {participant.name}
                    </span>
                  </div>

                  <span
                    className={cn(
                      "inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[11px] font-medium",
                      participant.hasVoted
                        ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                        : "border-border bg-muted/60 text-muted-foreground",
                    )}
                  >
                    {participant.hasVoted ? "Voted" : "Not Voted"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </>
  );
}

export default ParticipantsSidebar;
