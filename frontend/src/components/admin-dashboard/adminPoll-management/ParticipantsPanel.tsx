import { PanelRightClose, PanelRightOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import type { PollParticipant } from "./types";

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

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();

  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
}

interface ParticipantsSheetProps {
  participants: PollParticipant[];
  totalParticipants: number;
}

function ParticipantsSheet({
  participants,
  totalParticipants,
}: ParticipantsSheetProps) {
  const votedCount = participants.filter(
    (participant) => participant.hasVoted,
  ).length;
  const totalCount =
    totalParticipants > 0 ? totalParticipants : participants.length;

  return (
    <SheetContent
      side="right"
      showCloseButton={false}
      className="h-dvh gap-0 border-l border-border bg-card p-0 text-card-foreground data-[side=right]:h-dvh data-[side=right]:w-full data-[side=right]:sm:w-[360px]"
    >
      <SheetHeader className="shrink-0 border-b border-border px-5 py-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <SheetTitle className="font-heading text-base font-semibold tracking-tight text-foreground">
              Participants
            </SheetTitle>
            <SheetDescription className="mt-0.5 text-xs text-muted-foreground">
              {votedCount} of {totalCount} voted
            </SheetDescription>
          </div>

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
        </div>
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
            {participants.map((participant) => (
              <li
                key={participant.id}
                className="flex items-center justify-between gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-muted/50"
              >
                <div className="flex min-w-0 flex-1 items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-xs font-semibold text-foreground"
                  >
                    {getInitials(participant.name)}
                  </span>
                  <span
                    title={participant.name}
                    className="min-w-0 truncate text-sm font-medium text-foreground"
                  >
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
                  {participant.hasVoted ? "Voted" : "Not voted"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </SheetContent>
  );
}

export default ParticipantsSheet;
