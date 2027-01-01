export type PollStatus = "pending" | "active" | "completed";

export interface AdminPollOption {
  id: string;
  text: string;
  votes: number;
  percentage: number;
}

export interface PollParticipant {
  id: string;
  name: string;
  joinedAt: string;
  hasVoted: boolean;
}

export interface AdminPoll {
  id: string;
  question: string;
  status: PollStatus;
  duration: number;
  startedAt: string | null;
  endsAt: string | null;
  createdAt: string;
  options: AdminPollOption[];
  totalParticipants: number;
  totalVotes: number;
  participants: PollParticipant[];
}

export interface PollResultsPayload {
  totalParticipants: number;
  totalVotes: number;
  options: AdminPollOption[];
}

export interface PollStartedPayload {
  startedAt: string;
  endsAt: string;
}

export interface PollEndedPayload {
  status: PollStatus;
  endsAt: string | null;
}

export interface ParticipantJoinedPayload {
  totalParticipants: number;
}
