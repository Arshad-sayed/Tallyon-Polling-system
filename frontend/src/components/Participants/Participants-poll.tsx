import { useState } from "react";
import { useParams } from "@tanstack/react-router";

import StatCard from "@/components/admin-dashboard/StatCard";
import PollCountdown from "@/components/admin-dashboard/adminPoll-management/PollCountdown";
import HostedByCard from "@/components/hover-border-gradient-demo";

import ParticipantPollInfo from "./ParticipantPollInfo";
import { useParticipantPoll } from "./useParticipantPoll";

function ParticipantPoll() {
  const { pollSlug } = useParams({ from: "/polls/$pollSlug" });
  const { poll, hostName, remainingSeconds } = useParticipantPoll(pollSlug);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  return (
    <main className="mx-auto w-full max-w-7xl px-5 pb-10 sm:px-6 lg:px-8">
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:gap-2">
        <HostedByCard hostName={hostName} />

        <section
          aria-label="Poll statistics"
          className="md:flex md:flex-1 md:justify-end"
        >
          <div className="grid w-full grid-cols-1 gap-2 md:flex md:w-auto md:items-center">
            <StatCard
              compact
              title="Total Participants"
              value={poll.totalParticipants}
            />
          </div>
        </section>
      </div>

      <div className="mt-3 grid gap-4 md:mt-4 lg:grid-cols-[minmax(0,1fr)_minmax(300px,360px)]">
        <ParticipantPollInfo
          poll={poll}
          selectedOptionId={selectedOptionId}
          onVote={setSelectedOptionId}
        />

        <div className="flex min-w-0 flex-col gap-4">
          <PollCountdown
            status={poll.status}
            remainingSeconds={remainingSeconds}
          />
        </div>
      </div>
    </main>
  );
}

export default ParticipantPoll;
