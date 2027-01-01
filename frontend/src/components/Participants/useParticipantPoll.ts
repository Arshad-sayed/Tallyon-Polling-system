import { useEffect, useState } from "react";

import {
  createMockPoll,
  MOCK_HOST_NAME,
} from "@/components/admin-dashboard/adminPoll-management/mockPollData";
import type { AdminPoll } from "@/components/admin-dashboard/adminPoll-management/types";

export function useParticipantPoll(pollSlug: string) {
  const [poll, setPoll] = useState<AdminPoll>(() => {
    const mockPoll = createMockPoll(pollSlug);
    const startedAt = new Date();

    return {
      ...mockPoll,
      status: "active",
      startedAt: startedAt.toISOString(),
      endsAt: new Date(
        startedAt.getTime() + mockPoll.duration * 1000,
      ).toISOString(),
    };
  });
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (poll.status !== "active" || !poll.endsAt) return;

    const endsAtMs = new Date(poll.endsAt).getTime();

    const tick = () => {
      const currentNow = Date.now();
      setNow(currentNow);

      if (Number.isFinite(endsAtMs) && currentNow >= endsAtMs) {
        setPoll((current) =>
          current.status === "active"
            ? {
                ...current,
                status: "completed",
                endsAt: new Date(currentNow).toISOString(),
              }
            : current,
        );
      }
    };

    tick();
    const interval = window.setInterval(tick, 250);
    return () => window.clearInterval(interval);
  }, [poll.status, poll.endsAt]);

  const endsAtMs = poll.endsAt ? new Date(poll.endsAt).getTime() : null;
  const remainingSeconds =
    poll.status === "active" &&
    endsAtMs !== null &&
    Number.isFinite(endsAtMs)
      ? Math.max(0, Math.ceil((endsAtMs - now) / 1000))
      : 0;

  return {
    poll,
    hostName: MOCK_HOST_NAME,
    remainingSeconds,
  };
}
