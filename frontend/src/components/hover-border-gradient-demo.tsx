"use client";
import { useReducedMotion, type Variants } from "motion/react";

import { TextAnimate } from "@/components/ui/text-animate";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";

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

interface HostedByCardProps {
  hostName: string;
}

export default function HostedByCard({ hostName }: HostedByCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex w-full justify-start sm:w-auto">
      <HoverBorderGradient
        as="div"
        containerClassName="w-full rounded-full sm:w-fit"
        className="flex w-full items-center justify-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm text-black sm:w-auto dark:bg-black dark:text-white"
      >
        <TextAnimate
          as="span"
          animation="blurInUp"
          by="word"
          duration={TEXT_ANIMATION_DURATION}
          startOnView={false}
          once
          variants={
            prefersReducedMotion ? reducedMotionItemVariants : undefined
          }
          className="font-bold"
        >
          Hosted by
        </TextAnimate>
        <TextAnimate
          as="span"
          animation="blurInUp"
          by="word"
          duration={TEXT_ANIMATION_DURATION}
          startOnView={false}
          once
          variants={
            prefersReducedMotion ? reducedMotionItemVariants : undefined
          }
        >
          {hostName}
        </TextAnimate>
      </HoverBorderGradient>
    </div>
  );
}
