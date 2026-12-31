import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";

import { FaviconSearch } from "@/components/unlumen-ui/favicon-search";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

type PollStatus = "Active" | "Completed" | "Pending";
type PollFilter = "All" | PollStatus;

interface RecentPoll {
  id: string;
  title: string;
  createdAt: string;
  startDate: string;
  endDate: string;
  leadingOption: string;
  leadingPercent: number;
  status: PollStatus;
  votes: number;
}

type ConfirmAction =
  | { type: "end"; poll: RecentPoll }
  | { type: "delete"; poll: RecentPoll };

const DAY_MS = 86_400_000;

function startOfDay(date: Date) {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function dateFromOffset(days: number) {
  const date = startOfDay(new Date());
  date.setDate(date.getDate() + days);
  return date.toISOString();
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const mockPolls: RecentPoll[] = [
  {
    id: "weekend-brunch-spot",
    title: "Favorite Weekend Brunch Spot",
    createdAt: dateFromOffset(-2),
    startDate: dateFromOffset(-2),
    endDate: dateFromOffset(5),
    leadingOption: "Maple & Moss",
    leadingPercent: 42,
    status: "Active",
    votes: 1284,
  },
  {
    id: "local-coffee-roaster",
    title: "Best Local Coffee Roaster",
    createdAt: dateFromOffset(-5),
    startDate: dateFromOffset(-5),
    endDate: dateFromOffset(9),
    leadingOption: "Northside Roasters",
    leadingPercent: 38,
    status: "Active",
    votes: 956,
  },
  {
    id: "holiday-party-theme",
    title: "Annual Holiday Party Theme",
    createdAt: dateFromOffset(-8),
    startDate: dateFromOffset(-15),
    endDate: dateFromOffset(-3),
    leadingOption: "Winter Wonderland",
    leadingPercent: 47,
    status: "Completed",
    votes: 2431,
  },
  {
    id: "q1-team-offsite",
    title: "Q1 Team Offsite Destination",
    createdAt: dateFromOffset(-12),
    startDate: dateFromOffset(4),
    endDate: dateFromOffset(11),
    leadingOption: "Lisbon, Portugal",
    leadingPercent: 0,
    status: "Pending",
    votes: 0,
  },
  {
    id: "community-garden-fundraiser",
    title: "Community Garden Fundraiser",
    createdAt: dateFromOffset(-16),
    startDate: dateFromOffset(-30),
    endDate: dateFromOffset(-10),
    leadingOption: "Seed Library",
    leadingPercent: 53,
    status: "Completed",
    votes: 1763,
  },
];

const initialPolls = [...mockPolls].sort(
  (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
);

const filterOrder: PollFilter[] = ["All", "Active", "Pending", "Completed"];

const statusStyles: Record<PollStatus, string> = {
  Active:
    "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  Completed: "border-border bg-muted/60 text-muted-foreground",
  Pending:
    "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-400",
};

function getDateLabel(poll: RecentPoll) {
  const today = startOfDay(new Date());
  const start = startOfDay(new Date(poll.startDate));
  const end = startOfDay(new Date(poll.endDate));

  if (poll.status === "Pending") {
    const days = Math.max(
      0,
      Math.ceil((start.getTime() - today.getTime()) / DAY_MS),
    );
    if (days === 0) return "Starts today";
    return `Starts in ${days} ${days === 1 ? "day" : "days"}`;
  }

  if (poll.status === "Completed") {
    return `Ended ${dateFormatter.format(end)}`;
  }

  const days = Math.max(
    0,
    Math.ceil((end.getTime() - today.getTime()) / DAY_MS),
  );
  if (days === 0) return "Ends today";
  return `Ends in ${days} ${days === 1 ? "day" : "days"}`;
}

function StatusBadge({ status }: { status: PollStatus }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        statusStyles[status],
      )}
    >
      {status}
    </span>
  );
}

function ChevronRight() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-muted-foreground motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover/row:translate-x-0.5 motion-safe:group-focus-within/row:translate-x-0.5"
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="m9 18 6-6-6-6"
      />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="size-4"
    >
      <circle cx="5" cy="12" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="19" cy="12" r="1.5" />
    </svg>
  );
}

function PollMenu({
  poll,
  onCopy,
  onEnd,
  onDelete,
}: {
  poll: RecentPoll;
  onCopy: (poll: RecentPoll) => void;
  onEnd: (poll: RecentPoll) => void;
  onDelete: (poll: RecentPoll) => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Actions for ${poll.title}`}
        className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <MoreIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem onClick={() => onCopy(poll)}>
          Copy link
        </DropdownMenuItem>
        {poll.status === "Active" && (
          <DropdownMenuItem onClick={() => onEnd(poll)}>
            End poll
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={() => onDelete(poll)}>
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function LeadingOption({ poll }: { poll: RecentPoll }) {
  if (poll.votes === 0 || !poll.leadingOption) return null;

  return (
    <div className="mt-1.5 max-w-[280px]">
      <p className="truncate text-xs text-muted-foreground">
        Leading: {poll.leadingOption} · {poll.leadingPercent}%
      </p>
      <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-[#2563EB]"
          style={{
            width: `${Math.min(100, Math.max(0, poll.leadingPercent))}%`,
          }}
        />
      </div>
    </div>
  );
}

function RecentPolls() {
  const navigate = useNavigate();

  const [polls, setPolls] = useState<RecentPoll[]>(initialPolls);
  const [activeFilter, setActiveFilter] = useState<PollFilter>("All");
  const [query, setQuery] = useState("");
  const [confirmAction, setConfirmAction] = useState<ConfirmAction | null>(
    null,
  );
  const [copiedPollId, setCopiedPollId] = useState<string | null>(null);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    };
  }, []);

  const counts: Record<PollFilter, number> = {
    All: polls.length,
    Active: polls.filter((poll) => poll.status === "Active").length,
    Pending: polls.filter((poll) => poll.status === "Pending").length,
    Completed: polls.filter((poll) => poll.status === "Completed").length,
  };

  const normalizedQuery = query.trim().toLowerCase();
  const filteredPolls = polls.filter((poll) => {
    const matchesFilter =
      activeFilter === "All" || poll.status === activeFilter;
    const matchesSearch =
      normalizedQuery === "" ||
      poll.title.toLowerCase().includes(normalizedQuery);
    return matchesFilter && matchesSearch;
  });

  const handleCopyLink = async (poll: RecentPoll) => {
    const link = `${window.location.origin}/polls/${poll.id}`;

    try {
      await navigator.clipboard.writeText(link);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = link;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
      } catch {
        document.body.removeChild(textarea);
        return;
      }
      document.body.removeChild(textarea);
    }

    setCopiedPollId(poll.id);
    if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    copyTimeoutRef.current = setTimeout(() => setCopiedPollId(null), 2000);
  };

  const handleConfirm = () => {
    if (!confirmAction) return;

    if (confirmAction.type === "end") {
      setPolls((current) =>
        current.map((poll) =>
          poll.id === confirmAction.poll.id
            ? {
                ...poll,
                status: "Completed" as const,
                endDate: new Date().toISOString(),
              }
            : poll,
        ),
      );
    } else {
      setPolls((current) =>
        current.filter((poll) => poll.id !== confirmAction.poll.id),
      );
    }

    setConfirmAction(null);
  };

  const emptyMessage = (
    <p className="py-10 text-center text-sm text-muted-foreground">
      {normalizedQuery ? "No matching polls found" : "No polls found"}
    </p>
  );

  return (
    <section aria-label="Recent polls" className="mt-10">
      <h2 className="font-heading text-lg font-semibold tracking-tight text-foreground">
        Recent Polls
      </h2>

      <div className="mt-3 mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter polls by status"
          className="flex flex-wrap items-center gap-1"
        >
          {filterOrder.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  isActive
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                )}
              >
                {filter}
                <span className="text-xs text-muted-foreground tabular-nums">
                  {counts[filter]}
                </span>
              </button>
            );
          })}
        </div>

        <FaviconSearch
          value={query}
          onChange={setQuery}
          placeholder="Search polls..."
          onSearch={(value, domain) => {
            console.log(value, domain);
          }}
          className="w-full sm:w-64"
        />
      </div>

      <div className="hidden overflow-hidden rounded-xl border border-border bg-card md:block">
        {filteredPolls.length === 0 ? (
          emptyMessage
        ) : (
          <>
            <div className="grid grid-cols-[minmax(0,420px)_100px_minmax(0,1fr)_56px] items-center gap-x-3 border-b border-border px-5 py-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              <span>Poll</span>
              <span>Status</span>
              <span className="text-right">Votes</span>
              <span className="sr-only">Actions</span>
            </div>
            <ul className="divide-y divide-border">
              {filteredPolls.map((poll) => (
                <li
                  key={poll.id}
                  className="group/row relative grid grid-cols-[minmax(0,420px)_100px_minmax(0,1fr)_56px] items-center gap-x-3 px-5 py-4 transition-colors hover:bg-muted/50 focus-within:bg-muted/50"
                >
                  <a
                    onClick={() =>
                      navigate({
                        to: "/dashboard/polls/$pollId",
                        params: { pollId: poll.id },
                      })
                    }
                    aria-label={`Open poll: ${poll.title}`}
                    className="absolute inset-0 z-0 outline-none focus-visible:bg-muted/50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
                  />
                  <div className="pointer-events-none relative z-10 min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {poll.title}
                    </p>
                    <LeadingOption poll={poll} />
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {getDateLabel(poll)}
                    </p>
                  </div>
                  <div className="pointer-events-none relative z-10">
                    <StatusBadge status={poll.status} />
                  </div>
                  <div className="pointer-events-none relative z-10 justify-self-end text-right text-sm text-muted-foreground tabular-nums">
                    {poll.status === "Pending"
                      ? "Not started"
                      : `${poll.votes.toLocaleString()} votes`}
                  </div>
                  <div className="pointer-events-none relative z-10 flex items-center justify-end gap-1">
                    <ChevronRight />
                    <div className="pointer-events-auto relative z-20">
                      <PollMenu
                        poll={poll}
                        onCopy={handleCopyLink}
                        onEnd={(target) =>
                          setConfirmAction({ type: "end", poll: target })
                        }
                        onDelete={(target) =>
                          setConfirmAction({ type: "delete", poll: target })
                        }
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <div className="md:hidden">
        {filteredPolls.length === 0 ? (
          <div className="rounded-xl border border-border bg-card">
            {emptyMessage}
          </div>
        ) : (
          <ul className="space-y-3">
            {filteredPolls.map((poll) => (
              <li
                key={poll.id}
                className="group/row relative rounded-xl border border-border bg-card transition-colors hover:bg-muted/50 focus-within:bg-muted/50"
              >
                <a
                  onClick={() =>
                    navigate({
                      to: "/dashboard/polls/$pollId",
                      params: { pollId: poll.id },
                    })
                  }
                  aria-label={`Open poll: ${poll.title}`}
                  className="absolute inset-0 z-0 rounded-xl outline-none focus-visible:bg-muted/50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
                />
                <div className="pointer-events-none relative z-10 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="min-w-0 text-sm font-medium break-words text-foreground">
                      {poll.title}
                    </p>
                    <div className="pointer-events-auto relative z-20 -mt-2 -mr-2">
                      <PollMenu
                        poll={poll}
                        onCopy={handleCopyLink}
                        onEnd={(target) =>
                          setConfirmAction({ type: "end", poll: target })
                        }
                        onDelete={(target) =>
                          setConfirmAction({ type: "delete", poll: target })
                        }
                      />
                    </div>
                  </div>
                  <LeadingOption poll={poll} />
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-muted-foreground">
                      {getDateLabel(poll)}
                    </span>
                    <StatusBadge status={poll.status} />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {poll.status === "Pending"
                        ? "Not started"
                        : `${poll.votes.toLocaleString()} votes`}
                    </span>
                    <ChevronRight />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <AlertDialog
        open={confirmAction !== null}
        onOpenChange={(open) => {
          if (!open) setConfirmAction(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {confirmAction?.type === "delete"
                ? "Delete this poll?"
                : "End this poll?"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {confirmAction?.type === "delete"
                ? `This will permanently remove "${confirmAction.poll.title}" and its votes.`
                : confirmAction
                  ? `"${confirmAction.poll.title}" will be marked as completed.`
                  : ""}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant={
                confirmAction?.type === "delete" ? "destructive" : "default"
              }
              onClick={handleConfirm}
            >
              {confirmAction?.type === "delete" ? "Delete" : "End poll"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {copiedPollId && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-lg border border-border bg-popover px-3 py-2 text-xs font-medium text-popover-foreground shadow-sm"
        >
          Link copied
        </div>
      )}
    </section>
  );
}

export default RecentPolls;
