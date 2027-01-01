import { useCallback, useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

import {
  API_BASE_URL,
  fetchAdminPoll,
  fetchPublicPollHostName,
  startPollRequest,
  stopPollRequest,
} from "./pollApi";
import type {
  AdminPoll,
  ParticipantJoinedPayload,
  PollEndedPayload,
  PollResultsPayload,
  PollStartedPayload,
} from "./types";

export type PollAction = "start" | "stop";

interface PollLoadState {
  pollId: string;
  poll: AdminPoll | null;
  hostName: string | null;
  loading: boolean;
  error: string | null;
}

function toErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong";
}

export function useAdminPoll(pollId: string) {
  const [loadState, setLoadState] = useState<PollLoadState>({
    pollId,
    poll: null,
    hostName: null,
    loading: true,
    error: null,
  });
  const [reloadToken, setReloadToken] = useState(0);
  const [actionError, setActionError] = useState<string | null>(null);
  const [pendingAction, setPendingAction] = useState<PollAction | null>(null);
  const [now, setNow] = useState(() => Date.now());

  const refreshTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoStopRequestedRef = useRef(false);

  const isCurrentPoll = loadState.pollId === pollId;
  const poll = isCurrentPoll ? loadState.poll : null;
  const hostName = isCurrentPoll ? loadState.hostName : null;
  const loading = !isCurrentPoll || loadState.loading;
  const loadError = isCurrentPoll ? loadState.error : null;

  const setPoll = useCallback(
    (updater: (current: AdminPoll | null) => AdminPoll | null) => {
      setLoadState((current) => {
        if (current.pollId !== pollId) return current;
        return { ...current, poll: updater(current.poll) };
      });
    },
    [pollId],
  );

  const refreshPoll = useCallback(async () => {
    try {
      const nextPoll = await fetchAdminPoll(pollId);
      setPoll(() => nextPoll);
    } catch {
      // Live refreshes are best-effort; the next socket event retries.
    }
  }, [pollId, setPoll]);

  useEffect(() => {
    let cancelled = false;

    void Promise.allSettled([
      fetchAdminPoll(pollId),
      fetchPublicPollHostName(pollId),
    ]).then(([pollResult, publicPollResult]) => {
      if (cancelled) return;

      setLoadState({
        pollId,
        poll: pollResult.status === "fulfilled" ? pollResult.value : null,
        hostName:
          publicPollResult.status === "fulfilled"
            ? publicPollResult.value
            : null,
        loading: false,
        error:
          pollResult.status === "rejected"
            ? toErrorMessage(pollResult.reason)
            : null,
      });
    });

    return () => {
      cancelled = true;
    };
  }, [pollId, reloadToken]);

  useEffect(() => {
    if (loading || loadError) return;

    autoStopRequestedRef.current = false;

    const socket = io(API_BASE_URL, { withCredentials: true });

    const scheduleRefresh = () => {
      if (refreshTimerRef.current) clearTimeout(refreshTimerRef.current);
      refreshTimerRef.current = setTimeout(() => {
        refreshTimerRef.current = null;
        void refreshPoll();
      }, 120);
    };

    const joinRoom = () => {
      socket.emit("poll:join", { pollId }, () => {
        // Joining is retried on every reconnect.
      });
    };

    const handleParticipantJoined = (payload: ParticipantJoinedPayload) => {
      if (typeof payload?.totalParticipants === "number") {
        setPoll((current) =>
          current
            ? { ...current, totalParticipants: payload.totalParticipants }
            : current,
        );
      }
      scheduleRefresh();
    };

    const handleVoteUpdated = (payload: PollResultsPayload) => {
      if (!payload || !Array.isArray(payload.options)) return;

      const updatedOptions = new Map(
        payload.options.map((option) => [option.id, option]),
      );

      setPoll((current) => {
        if (!current) return current;

        return {
          ...current,
          totalParticipants:
            payload.totalParticipants ?? current.totalParticipants,
          totalVotes: payload.totalVotes ?? current.totalVotes,
          options: current.options.map((option) => {
            const next = updatedOptions.get(option.id);
            return next
              ? {
                  ...option,
                  votes: next.votes,
                  percentage: next.percentage,
                }
              : option;
          }),
        };
      });

      scheduleRefresh();
    };

    const handlePollStarted = (payload: PollStartedPayload) => {
      autoStopRequestedRef.current = false;
      setActionError(null);
      setNow(Date.now());
      setPoll((current) =>
        current
          ? {
              ...current,
              status: "active",
              startedAt: payload?.startedAt ?? current.startedAt,
              endsAt: payload?.endsAt ?? current.endsAt,
            }
          : current,
      );
    };

    const handlePollEnded = (payload?: PollEndedPayload) => {
      setActionError(null);
      setPoll((current) =>
        current
          ? {
              ...current,
              status: "completed",
              endsAt: payload?.endsAt ?? current.endsAt,
            }
          : current,
      );
      scheduleRefresh();
    };

    socket.on("connect", joinRoom);
    socket.on("participant:joined", handleParticipantJoined);
    socket.on("vote:updated", handleVoteUpdated);
    socket.on("poll:started", handlePollStarted);
    socket.on("poll:stopped", handlePollEnded);
    socket.on("poll:completed", handlePollEnded);

    if (socket.connected) joinRoom();

    return () => {
      if (refreshTimerRef.current) {
        clearTimeout(refreshTimerRef.current);
        refreshTimerRef.current = null;
      }
      socket.emit("poll:leave", { pollId });
      socket.off("connect", joinRoom);
      socket.off("participant:joined", handleParticipantJoined);
      socket.off("vote:updated", handleVoteUpdated);
      socket.off("poll:started", handlePollStarted);
      socket.off("poll:stopped", handlePollEnded);
      socket.off("poll:completed", handlePollEnded);
      socket.disconnect();
    };
  }, [pollId, loading, loadError, refreshPoll, setPoll]);

  useEffect(() => {
    if (poll?.status !== "active" || !poll.endsAt) return;

    const interval = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(interval);
  }, [poll?.status, poll?.endsAt]);

  const startPoll = useCallback(async () => {
    if (!poll || poll.status !== "pending" || pendingAction) return;

    setPendingAction("start");
    setActionError(null);

    try {
      const updated = await startPollRequest(pollId);
      autoStopRequestedRef.current = false;
      setNow(Date.now());
      setPoll((current) =>
        current
          ? {
              ...current,
              status: updated.status,
              startedAt: updated.startedAt,
              endsAt: updated.endsAt,
            }
          : current,
      );
    } catch (error) {
      setActionError(toErrorMessage(error));
    } finally {
      setPendingAction(null);
    }
  }, [poll, pendingAction, pollId, setPoll]);

  const stopPoll = useCallback(
    async ({ silent = false }: { silent?: boolean } = {}) => {
      if (!poll || poll.status !== "active" || pendingAction) return;

      setPendingAction("stop");
      if (!silent) setActionError(null);

      try {
        const updated = await stopPollRequest(pollId);
        setPoll((current) =>
          current
            ? {
                ...current,
                status: updated.status,
                endsAt: updated.endsAt,
              }
            : current,
        );
      } catch (error) {
        if (!silent) {
          setActionError(toErrorMessage(error));
        }
        // The poll may already have expired on the server.
        await refreshPoll();
      } finally {
        setPendingAction(null);
      }
    },
    [pendingAction, poll, pollId, refreshPoll, setPoll],
  );

  const endsAtMs = poll?.endsAt ? new Date(poll.endsAt).getTime() : null;

  useEffect(() => {
    if (
      poll?.status !== "active" ||
      endsAtMs === null ||
      !Number.isFinite(endsAtMs)
    ) {
      return;
    }

    if (now < endsAtMs || autoStopRequestedRef.current) return;

    autoStopRequestedRef.current = true;
    void stopPoll({ silent: true });
  }, [endsAtMs, now, poll?.status, stopPoll]);

  const remainingSeconds =
    poll?.status === "active" &&
    endsAtMs !== null &&
    Number.isFinite(endsAtMs)
      ? Math.max(0, Math.ceil((endsAtMs - now) / 1000))
      : 0;

  const retry = () => {
    setActionError(null);
    setLoadState({
      pollId,
      poll: null,
      hostName: null,
      loading: true,
      error: null,
    });
    setReloadToken((token) => token + 1);
  };

  return {
    poll,
    hostName,
    loading,
    loadError,
    actionError,
    pendingAction,
    remainingSeconds,
    retry,
    startPoll,
    stopPoll: () => stopPoll(),
  };
}
