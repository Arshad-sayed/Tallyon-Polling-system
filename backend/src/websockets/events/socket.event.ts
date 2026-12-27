export const SOCKET_EVENTS = {
  CONNECTION: "connection",
  DISCONNECT: "disconnect",

  POLL_JOIN: "poll:join",
  POLL_LEAVE: "poll:leave",

  PARTICIPANT_JOINED: "participant:joined",

  VOTE_UPDATED: "vote:updated",

  POLL_STARTED: "poll:started",
  POLL_STOPPED: "poll:stopped",
  POLL_COMPLETED: "poll:completed",
} as const;
