import { useNavigate, useParams } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";

import StatCard from "@/components/admin-dashboard/StatCard";
import HostedByCard from "@/components/hover-border-gradient-demo";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";

import ParticipantsSheet, { ParticipantsTrigger } from "./ParticipantsPanel";
import PollControls from "./PollControls";
import PollCountdown from "./PollCountdown";
import PollInfo from "./PollInfo";
import SharePollLink from "./SharePollLink";
import { useAdminPoll } from "./useAdminPoll";

function AdminPollManagement() {
  const { pollId } = useParams({ from: "/dashboard/polls/$pollId" });
  const navigate = useNavigate();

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

  return (
    <Sheet>
      <main className="mx-auto w-full max-w-7xl px-5 pb-10 sm:px-6 lg:px-8">
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:gap-2">
          <HostedByCard hostName={hostName} />

          <section
            aria-label="Poll statistics"
            className="md:flex md:flex-1 md:justify-center md:pr-20"
          >
            <div className="grid w-full grid-cols-2 gap-2 md:flex md:w-auto md:flex-wrap md:items-center md:justify-center md:gap-3">
              <StatCard
                compact
                title="Total Participants"
                value={poll?.totalParticipants ?? 0}
              />
              <StatCard
                compact
                title="Total Votes"
                value={poll?.totalVotes ?? 0}
              />
            </div>
          </section>

          <ParticipantsTrigger className="hidden md:inline-flex" />
        </div>

        <div className="mt-3 flex justify-end md:hidden">
          <ParticipantsTrigger />
        </div>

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
          <div className="mt-3 grid gap-4 md:mt-4 lg:grid-cols-[minmax(0,1fr)_minmax(300px,360px)]">
            <PollInfo poll={poll} />

            <div className="flex min-w-0 flex-col gap-4">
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
        </>
      )}
      </main>

      <ParticipantsSheet
        participants={poll?.participants ?? []}
        totalParticipants={poll?.totalParticipants ?? 0}
      />
    </Sheet>
  );
}

export default AdminPollManagement;
