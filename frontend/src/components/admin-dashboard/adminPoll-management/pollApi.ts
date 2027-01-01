import type { AdminPoll, PollStatus } from "./types";

export const API_BASE_URL = (
  import.meta.env.VITE_API_URL ?? "http://localhost:5000"
).replace(/\/+$/, "");

interface ApiEnvelope {
  success: boolean;
  message?: string;
}

interface AdminPollResponse extends ApiEnvelope {
  poll: AdminPoll;
}

interface PublicPollResponse extends ApiEnvelope {
  poll: {
    id: string;
    hostName: string | null;
  };
}

interface PollMutationResponse extends ApiEnvelope {
  poll: {
    id: string;
    status: PollStatus;
    startedAt: string | null;
    endsAt: string | null;
  };
}

async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}/api${path}`, {
    credentials: "include",
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  const body = (await response.json().catch(() => null)) as
    | (T & ApiEnvelope)
    | null;

  if (!response.ok || !body?.success) {
    throw new Error(body?.message ?? `Request failed (${response.status})`);
  }

  return body;
}

export async function fetchAdminPoll(pollId: string): Promise<AdminPoll> {
  const data = await apiRequest<AdminPollResponse>(
    `/polls/${encodeURIComponent(pollId)}`,
  );
  return data.poll;
}

export async function fetchPublicPollHostName(
  pollId: string,
): Promise<string | null> {
  const data = await apiRequest<PublicPollResponse>(
    `/polls/${encodeURIComponent(pollId)}/public`,
  );
  return data.poll.hostName;
}

export async function startPollRequest(
  pollId: string,
): Promise<PollMutationResponse["poll"]> {
  const data = await apiRequest<PollMutationResponse>(
    `/polls/${encodeURIComponent(pollId)}/start`,
    { method: "POST" },
  );
  return data.poll;
}

export async function stopPollRequest(
  pollId: string,
): Promise<PollMutationResponse["poll"]> {
  const data = await apiRequest<PollMutationResponse>(
    `/polls/${encodeURIComponent(pollId)}/stop`,
    { method: "POST" },
  );
  return data.poll;
}
