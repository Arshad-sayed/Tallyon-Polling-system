import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

import GreenMascot from "./mascots/GreenMascot";
import PurpleMascot from "./mascots/PurpleMascot";

type CallToActionProps = {
  className?: string;
  onCreatePoll: () => void;
};

function CallToAction({ className, onCreatePoll }: CallToActionProps) {
  const reducedMotion = Boolean(useReducedMotion());

  const animateMascot = reducedMotion ? { y: 0 } : { y: [0, -8, 0] };
  const transition = (delay: number) =>
    reducedMotion
      ? { duration: 0 }
      : {
          duration: 4,
          delay,
          repeat: Infinity,
          ease: "easeInOut" as const,
        };

  return (
    <section
      aria-labelledby="call-to-action-heading"
      className={cn(
        "pointer-events-none z-10 flex w-full items-center justify-center p-3 sm:p-4",
        className,
      )}
    >
      <div className="pointer-events-auto relative left-0 right-0 aspect-[4/5] w-full max-w-[min(100%,calc(clamp(20rem,48svh,30rem)-1.5rem))] text-center [container-type:inline-size] sm:max-w-[min(100%,calc(clamp(26rem,55svh,36rem)-2rem))] md:aspect-[2.2/1] md:max-w-[min(100%,1024px,calc((clamp(26rem,55svh,36rem)-2rem)*2.2))]">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute top-[14%] left-[3%] z-10 w-[18cqw] md:top-[8%] md:left-[12%] md:w-[12cqw]"
          animate={animateMascot}
          transition={transition(0)}
        >
          <GreenMascot className="h-auto w-full -rotate-12" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute top-[64%] right-[3%] z-10 w-[18cqw] md:top-[40%] md:right-auto md:left-[68%] md:w-[13cqw]"
          animate={animateMascot}
          transition={transition(1)}
        >
          <PurpleMascot className="h-auto w-full rotate-[8deg]" />
        </motion.div>

        <h2
          id="call-to-action-heading"
          className="absolute top-[32.3%] left-0 right-0 z-20 w-full text-center font-semibold lowercase leading-[0.95] tracking-[-0.05em] text-[12cqw] text-[#F8F5EC] [text-shadow:0_1px_2px_rgba(8,35,75,0.45),0_4px_24px_rgba(8,35,75,0.55)] md:top-[7%] md:translate-y-8 md:text-[7.5cqw]"
          style={{ fontFamily: '"Jost", sans-serif' }}
        >
          <span className="block whitespace-nowrap">got a question?</span>
          <span className="block whitespace-nowrap">put it to</span>
          <span className="block whitespace-nowrap">a vote.</span>
        </h2>

        <button
          type="button"
          onClick={onCreatePoll}
          className="font-primary absolute top-[82%] left-1/2 z-20 inline-flex -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-2 rounded-[4px] bg-[#FFD43B] px-[22px] py-[14px] text-[16px] leading-none font-semibold tracking-[-0.01em] text-[#0A0A0A] transition-colors duration-200 hover:bg-[#FFDF66] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD43B] md:top-[87%] md:px-5 md:py-3 md:text-[15px]"
        >
          <span aria-hidden="true" className="size-2 shrink-0 bg-black" />
          Create poll
        </button>
      </div>
    </section>
  );
}

export default CallToAction;
