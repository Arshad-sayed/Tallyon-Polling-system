import { createRoute } from "@tanstack/react-router";

import ParticipantPoll from "@/components/Participants/Participants-poll";
import { pollsRoute } from "./polls";

export const participantPollRoute = createRoute({
  getParentRoute: () => pollsRoute,
  path: "$pollSlug",
  component: ParticipantPoll,
});
