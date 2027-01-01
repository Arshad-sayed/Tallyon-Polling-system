import { createRoute } from "@tanstack/react-router";
import { route as rootRoute } from "./__root";
import ParticipantPoll from "@/components/Participants/Participants-poll";

export const participantPollRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/polls/$pollSlug",
  component: ParticipantPoll,
});
