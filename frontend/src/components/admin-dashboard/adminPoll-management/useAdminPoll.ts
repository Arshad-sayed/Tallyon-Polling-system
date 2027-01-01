import { useCallback, useEffect, useState } from "react";

import { createMockPoll, MOCK_HOST_NAME } from "./mockPollData";
import type { AdminPoll } from "./types";

export type PollAction = "start" | "stop";

export function useAdminPoll(pollId: string) {
  const [poll, setPoll] = useState<AdminPoll>(() => createMockPoll(pollId));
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

    const interval = window.setInterval(tick, 250);
    return () => window.clearInterval(interval);
  }, [poll.status, poll.endsAt]);

  const startPoll = useCallback(() => {
    const startedAt = new Date();
    setNow(startedAt.getTime());
    setPoll((current) => {
      if (current.status !== "pending") return current;

      return {
        ...current,
        status: "active",
        startedAt: startedAt.toISOString(),
        endsAt: new Date(
          startedAt.getTime() + current.duration * 1000,
        ).toISOString(),
      };
    });
  }, []);

  const stopPoll = useCallback(() => {
    const endedAt = new Date();
    setNow(endedAt.getTime());
    setPoll((current) =>
      current.status === "active"
        ? {
            ...current,
            status: "completed",
            endsAt: endedAt.toISOString(),
          }
        : current,
    );
  }, []);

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
    loading: false,
    loadError: null,
    actionError: null,
    pendingAction: null as PollAction | null,
    remainingSeconds,
    retry: () => undefined,
    startPoll,
    stopPoll,
  };
}
