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

// TEST DATA: dummy participants added to test scrolling and long-name truncation.
// Remove this block and its spread in createMockPoll to restore the original data.
const testParticipants: PollParticipant[] = [
  {
    id: "participant-9",
    name: "Aisha Rahman",
    joinedAt: "2027-01-01T09:26:00.000Z",
    hasVoted: true,
  },
  {
    id: "participant-10",
    name: "Mateo Alvarez",
    joinedAt: "2027-01-01T09:28:00.000Z",
    hasVoted: false,
  },
  {
    id: "participant-11",
    name: "Hana Kobayashi",
    joinedAt: "2027-01-01T09:30:00.000Z",
    hasVoted: true,
  },
  {
    id: "participant-12",
    name: "Oliver Bennett",
    joinedAt: "2027-01-01T09:32:00.000Z",
    hasVoted: false,
  },
  {
    id: "participant-13",
    name: "Zara Hussain",
    joinedAt: "2027-01-01T09:34:00.000Z",
    hasVoted: true,
  },
  {
    id: "participant-14",
    name: "Lucas Moreau",
    joinedAt: "2027-01-01T09:36:00.000Z",
    hasVoted: false,
  },
  {
    id: "participant-15",
    name: "Nia Thompson",
    joinedAt: "2027-01-01T09:38:00.000Z",
    hasVoted: true,
  },
  {
    id: "participant-16",
    name: "Ravi Deshmukh",
    joinedAt: "2027-01-01T09:40:00.000Z",
    hasVoted: false,
  },
  {
    id: "participant-17",
    name: "Elena Petrova",
    joinedAt: "2027-01-01T09:42:00.000Z",
    hasVoted: true,
  },
  {
    id: "participant-18",
    name: "Caleb Richardson",
    joinedAt: "2027-01-01T09:44:00.000Z",
    hasVoted: false,
  },
  {
    id: "participant-19",
    name: "Yuki Tanaka",
    joinedAt: "2027-01-01T09:46:00.000Z",
    hasVoted: true,
  },
  {
    id: "participant-20",
    name: "Amara Osei",
    joinedAt: "2027-01-01T09:48:00.000Z",
    hasVoted: false,
  },
  {
    id: "participant-21",
    name: "Felix Andersen",
    joinedAt: "2027-01-01T09:50:00.000Z",
    hasVoted: true,
  },
  {
    id: "participant-22",
    name: "Leila Haddad",
    joinedAt: "2027-01-01T09:52:00.000Z",
    hasVoted: false,
  },
  {
    id: "participant-23",
    name: "Samuel Adeyemi",
    joinedAt: "2027-01-01T09:54:00.000Z",
    hasVoted: true,
  },
  {
    id: "participant-24",
    name: "Anastasia Montgomery-Wellington Fairchild",
    joinedAt: "2027-01-01T09:56:00.000Z",
    hasVoted: false,
  },
  {
    id: "participant-25",
    name: "Bartholomew Maximilian von Castellanos",
    joinedAt: "2027-01-01T09:58:00.000Z",
    hasVoted: true,
  },
  {
    id: "participant-26",
    name: "Mei Lin Chen",
    joinedAt: "2027-01-01T10:00:00.000Z",
    hasVoted: false,
  },
  {
    id: "participant-27",
    name: "Gabriel Santos",
    joinedAt: "2027-01-01T10:02:00.000Z",
    hasVoted: true,
  },
  {
    id: "participant-28",
    name: "Freya Lindqvist",
    joinedAt: "2027-01-01T10:04:00.000Z",
    hasVoted: false,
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
  const participants = [...mockParticipants, ...testParticipants];

  return {
    id: pollId || "mock-poll",
    question: "Which feature should we build next?",
    status: "pending",
    duration: MOCK_POLL_DURATION_SECONDS,
    startedAt: null,
    endsAt: null,
    createdAt: new Date().toISOString(),
    options: mockOptions,
    totalParticipants: participants.length,
    totalVotes: mockOptions.reduce((total, option) => total + option.votes, 0),
    participants,
  };
}
