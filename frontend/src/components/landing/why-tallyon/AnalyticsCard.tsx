import { useEffect } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useTransform,
} from "motion/react";

import { cn } from "@/lib/utils";

import {
  BENTO_CARD_CLASSES,
  REVEAL_EASE,
  columnGrowVariants,
  tileTransition,
  tileVariants,
  type BentoCardProps,
} from "./motion";

const VOTE_TOTAL = 128;
const ACTIVITY_BARS = [34, 52, 41, 66, 48, 78, 60, 90] as const;

function AnalyticsCard({ revealDelay, reducedMotion, className }: BentoCardProps) {
  const count = useMotionValue(reducedMotion ? VOTE_TOTAL : 0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (reducedMotion) {
      count.set(VOTE_TOTAL);
      return;
    }

    const controls = animate(count, VOTE_TOTAL, {
      duration: 1.1,
      delay: revealDelay + 0.35,
      ease: REVEAL_EASE,
    });

    return () => controls.stop();
  }, [count, reducedMotion, revealDelay]);

  return (
    <motion.article
      variants={tileVariants}
      transition={tileTransition}
      whileHover={{ y: -6 }}
      className={cn(
        BENTO_CARD_CLASSES,
        "border-blue-300/20 bg-[#2563EB] text-white shadow-[0_24px_56px_-32px_rgba(37,99,235,0.7)] hover:shadow-[0_32px_64px_-30px_rgba(37,99,235,0.75)]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,rgba(255,255,255,0.16),transparent_42%)]"
      />

      <div className="relative z-10 flex flex-1 flex-col">
        <h3
          className="text-[22px] leading-[1.15] font-medium tracking-[-0.02em] text-white sm:text-[26px] lg:text-[20px]"
          style={{ fontFamily: '"Jost", sans-serif' }}
        >
          Live poll analytics
        </h3>
        <p className="mt-2 max-w-[34ch] text-[14px] leading-relaxed text-white/75">
          See results build as votes come in.
        </p>

        <div className="mt-7 flex flex-1 items-end justify-between gap-3 lg:mt-5 lg:gap-2">
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] text-white/65 uppercase lg:text-[10px]">
              Votes so far
            </p>
            <p
              className="mt-2 text-[56px] leading-[0.9] font-medium tracking-[-0.045em] text-white tabular-nums sm:text-[64px] lg:mt-1.5 lg:text-[48px]"
              style={{ fontFamily: '"Jost", sans-serif' }}
            >
              <motion.span>{rounded}</motion.span>
            </p>
          </div>

          <div
            aria-hidden="true"
            className="flex h-[72px] shrink-0 items-end gap-1.5 pb-1 lg:h-[56px] lg:gap-1 lg:pb-0"
          >
            {ACTIVITY_BARS.map((height, index) => (
              <motion.span
                key={index}
                className="w-2.5 origin-bottom rounded-full bg-white/85 lg:w-2"
                style={{ height: `${height}%` }}
                variants={columnGrowVariants}
                custom={revealDelay + 0.4 + index * 0.05}
                initial={reducedMotion ? false : "hidden"}
                animate="visible"
              />
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default AnalyticsCard;
