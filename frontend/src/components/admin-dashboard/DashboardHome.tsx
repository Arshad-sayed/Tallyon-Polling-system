import { useCallback, useState } from "react";
import { useReducedMotion, type Variants } from "motion/react";

import CreatePollButton from "@/components/admin-dashboard/CreatePollButton";
import DashboardStats from "@/components/admin-dashboard/DashboardStats";
import RecentPolls from "@/components/admin-dashboard/RecentPolls";
import { TextAnimate } from "@/components/ui/text-animate";

const TEXT_ANIMATION_DURATION = 0.4;

const reducedMotionItemVariants: Variants = {
  hidden: { opacity: 1, y: 0, filter: "blur(0px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0 },
  },
  exit: { opacity: 0, transition: { duration: 0 } },
};

function DashboardHome() {
  const [headingAnimationComplete, setHeadingAnimationComplete] =
    useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleHeadingAnimationComplete = useCallback(() => {
    setHeadingAnimationComplete(true);
  }, []);

  return (
    <main className="mx-auto w-full max-w-7xl px-5 pb-10 sm:px-6 lg:px-8">
      <div className="mt-6 min-w-0">
        <TextAnimate
          as="h1"
          animation="blurInUp"
          by="word"
          duration={TEXT_ANIMATION_DURATION}
          startOnView={false}
          once
          variants={
            prefersReducedMotion ? reducedMotionItemVariants : undefined
          }
          onAnimationComplete={handleHeadingAnimationComplete}
          className="font-heading text-[26px] leading-tight font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          Dashboard
        </TextAnimate>
        <TextAnimate
          as="p"
          animation="blurInUp"
          by="word"
          duration={TEXT_ANIMATION_DURATION}
          startOnView={false}
          once
          animate={headingAnimationComplete ? "show" : "hidden"}
          variants={
            prefersReducedMotion ? reducedMotionItemVariants : undefined
          }
          className="mt-0.5 text-sm text-muted-foreground"
        >
          Manage and track your polls
        </TextAnimate>
      </div>

      <DashboardStats />
      <div className="mt-4 flex justify-end">
        <CreatePollButton />
      </div>
      <RecentPolls />
    </main>
  );
}

export default DashboardHome;
