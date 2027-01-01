import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Loader2, Users } from "lucide-react";
import { useReducedMotion, type Variants } from "motion/react";

import StatCard from "@/components/admin-dashboard/StatCard";
import { Button } from "@/components/ui/button";
import { TextAnimate } from "@/components/ui/text-animate";

import ParticipantsSidebar from "./ParticipantsSidebar";
import PollControls from "./PollControls";
import PollCountdown from "./PollCountdown";
import PollInfo from "./PollInfo";
import SharePollLink from "./SharePollLink";
import { useAdminPoll } from "./useAdminPoll";

const TEXT_ANIMATION_DURATION = 0.4;

const reducedMotionItemVariants: Variants = {
  hidden: { opacity: 1, y: 0, filter: "blur(0px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0 },
  },
  exit: { opacity: 0, transition: { duration: 0 } },
};

function AdminPollManagement() {
  const { pollId } = useParams({ from: "/dashboard/polls/$pollId" });
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const {
    poll,
    hostName,
    loading,
    loadError,
    actionError,
    pendingAction,
    remainingSeconds,
    retry,
    startPoll,
    stopPoll,
  } = useAdminPoll(pollId);

  useEffect(() => {
    if (!sidebarOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSidebarOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sidebarOpen]);

  return (
    <main className="mx-auto w-full max-w-7xl px-5 pb-10 sm:px-6 lg:px-8">
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Dashboard
          </Link>

          <TextAnimate
            as="h1"
            animation="blurInUp"
            by="word"
            duration={TEXT_ANIMATION_DURATION}
            startOnView={false}
            once
            variants={
              prefersReducedMotion ? reducedMotionItemVariants : undefined
            }
            className="mt-2 font-heading text-[26px] leading-tight font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            Poll Management
          </TextAnimate>
        </div>

        {poll && (
          <Button
            type="button"
            variant="outline"
            aria-expanded={sidebarOpen}
            aria-controls="participants-sidebar"
            onClick={() => setSidebarOpen((open) => !open)}
            className="h-10 rounded-xl px-3.5 text-sm"
          >
            <Users aria-hidden="true" className="size-4" />
            Participants
            <span className="ml-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-muted px-1.5 py-0.5 text-xs font-medium text-muted-foreground tabular-nums">
              {poll.totalParticipants}
            </span>
          </Button>
        )}
      </div>

      <section aria-label="Poll statistics" className="mt-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <StatCard
            title="Total Participants"
            value={poll?.totalParticipants ?? 0}
          />
          <StatCard title="Total Votes" value={poll?.totalVotes ?? 0} />
        </div>
      </section>

      {loading ? (
        <div className="mt-4 flex min-h-64 items-center justify-center gap-2 rounded-xl border border-border bg-card">
          <Loader2
            aria-hidden="true"
            className="size-4 animate-spin text-muted-foreground motion-reduce:animate-none"
          />
          <span className="text-sm text-muted-foreground">Loading poll...</span>
        </div>
      ) : loadError || !poll ? (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-border bg-card p-6 text-center"
        >
          <p className="text-sm font-medium text-foreground">
            {loadError ?? "Poll not found"}
          </p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={retry}
              className="h-9 rounded-lg"
            >
              Try again
            </Button>
            <Button
              type="button"
              onClick={() => navigate({ to: "/dashboard" })}
              className="h-9 rounded-lg"
            >
              Back to dashboard
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(300px,360px)]">
            <PollInfo poll={poll} hostName={hostName} />

            <div className="flex flex-col gap-4">
              <PollCountdown
                status={poll.status}
                remainingSeconds={remainingSeconds}
              />
              <PollControls
                status={poll.status}
                pendingAction={pendingAction}
                actionError={actionError}
                onStart={() => void startPoll()}
                onEnd={stopPoll}
              />
              <SharePollLink pollId={poll.id} />
            </div>
          </div>

          <ParticipantsSidebar
            open={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            participants={poll.participants}
            totalParticipants={poll.totalParticipants}
          />
        </>
      )}
    </main>
  );
}

export default AdminPollManagement;
