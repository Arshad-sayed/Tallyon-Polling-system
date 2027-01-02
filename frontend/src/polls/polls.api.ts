import { api } from "@/lib/api";

// types
export interface CreatePollPayload {
  question: string;
  duration: number;
  options: [string, string];
}

export type PollSatus = "pending" | "active" | "completed";

export interface AdminPoll {
  id: string;
  adminId: string;
  question: string;
  status: PollSatus;
  duration: number;
  startedAt: string | null;
  endsAt: string | null;
  createdAt: string;
}

export interface AdminPollStats {
  totalHosted: number;
  active: number;
  pending: number;
  completed: number;
}

// Api functions
export const createPoll = async (payload: CreatePollPayload) => {
  const response = await api.post("/api/polls", payload);
  return response.data;
};

export const getAdminPolls = async () => {
  const response = await api.get("/api/polls");
  return response.data;
};
export const getAdminPollStats = async () => {
  const response = await api.get("/api/polls/stats");
  return response.data;
};
