import type { AdminPoll, PollParticipant } from "./types";

export const MOCK_HOST_NAME = "Arshad Sayed";

export const MOCK_POLL_DURATION_SECONDS = 180;

const mockParticipants: PollParticipant[] = [
  {
    id: "participant-1",
    name: "Maya Patel",
    joinedAt: "2027-01-01T09:10:00.000Z",
    hasVoted: true,
  },
  {
    id: "participant-2",
    name: "Liam Carter",
    joinedAt: "2027-01-01T09:12:00.000Z",
    hasVoted: true,
  },
  {
    id: "participant-3",
    name: "Sofia Martinez",
    joinedAt: "2027-01-01T09:14:00.000Z",
    hasVoted: true,
  },
  {
    id: "participant-4",
    name: "Noah Williams",
    joinedAt: "2027-01-01T09:16:00.000Z",
    hasVoted: false,
  },
  {
    id: "participant-5",
    name: "Priya Sharma",
    joinedAt: "2027-01-01T09:18:00.000Z",
    hasVoted: true,
  },
  {
    id: "participant-6",
    name: "Ethan Brooks",
    joinedAt: "2027-01-01T09:20:00.000Z",
    hasVoted: true,
  },
  {
    id: "participant-7",
    name: "Chloe Nguyen",
    joinedAt: "2027-01-01T09:22:00.000Z",
    hasVoted: false,
  },
  {
    id: "participant-8",
    name: "Daniel Okafor",
    joinedAt: "2027-01-01T09:24:00.000Z",
    hasVoted: true,
  },
];

const mockOptions = [
  {
    id: "mock-option-1",
    text: "Live analytics dashboard",
    votes: 4,
    percentage: 66.67,
  },
  {
    id: "mock-option-2",
    text: "Team collaboration workspaces",
    votes: 2,
    percentage: 33.33,
  },
];

export function createMockPoll(pollId: string): AdminPoll {
  return {
    id: pollId || "mock-poll",
    question: "Which feature should we build next?",
    status: "pending",
    duration: MOCK_POLL_DURATION_SECONDS,
    startedAt: null,
    endsAt: null,
    createdAt: new Date().toISOString(),
    options: mockOptions,
    totalParticipants: mockParticipants.length,
    totalVotes: mockOptions.reduce((total, option) => total + option.votes, 0),
    participants: mockParticipants,
  };
}
