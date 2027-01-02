import { api } from "@/lib/api";

interface CreatePollPayload {
  question: string;
  duration: number;
  options: [string, string];
}

export const createPoll = async (payload: CreatePollPayload) => {
  const response = await api.post("/api/polls", payload);
  return response.data;
};
