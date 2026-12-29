import { Check } from "lucide-react";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

import {
  BENTO_CARD_CLASSES,
  chipInVariants,
  tileTransition,
  tileVariants,
  type BentoCardProps,
} from "./motion";

function OneVoteCard({ revealDelay, reducedMotion, className }: BentoCardProps) {
  return (
    <motion.article
      variants={tileVariants}
      transition={tileTransition}
      whileHover={{ y: -6 }}
      className={cn(
        BENTO_CARD_CLASSES,
        "border-white/10 bg-[#081020] text-white shadow-[0_24px_56px_-34px_rgba(0,0,0,0.9)] hover:shadow-[0_30px_64px_-32px_rgba(0,0,0,0.95)]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(37,99,235,0.2),transparent_46%)]"
      />

      <div className="relative z-10 flex flex-1 flex-col">
        <h3
          className="text-[22px] leading-[1.15] font-medium tracking-[-0.02em] text-white sm:text-[26px] lg:text-[20px]"
          style={{ fontFamily: '"Jost", sans-serif' }}
        >
          One vote per participant
        </h3>
        <p className="mt-2 max-w-[34ch] text-[14px] leading-relaxed text-white/65">
          Each person counts once.
        </p>

        <div className="mt-8 flex flex-1 items-end justify-between gap-4 lg:mt-4 lg:gap-3">
          <div>
            <p
              className="text-[72px] leading-[0.78] font-medium tracking-[-0.06em] text-white sm:text-[80px] lg:text-[52px]"
              style={{ fontFamily: '"Jost", sans-serif' }}
            >
              1
            </p>
            <p className="mt-4 text-[12px] leading-none text-white/50 lg:mt-2 lg:text-[11px]">
              per person
            </p>
          </div>

          <motion.div
            variants={chipInVariants}
            custom={revealDelay + 0.5}
            initial={reducedMotion ? false : "hidden"}
            animate="visible"
            className="mb-1"
          >
            <div className="flex -rotate-3 items-center gap-2.5 rounded-2xl bg-[#2563EB] px-3 py-2.5 pr-4 shadow-[0_18px_36px_-18px_rgba(37,99,235,0.95)] transition-transform duration-300 group-hover:rotate-0 motion-reduce:transition-none motion-reduce:group-hover:-rotate-3 lg:gap-2 lg:rounded-xl lg:px-2.5 lg:py-2 lg:pr-3">
              <span className="grid size-8 place-items-center rounded-full bg-white/15 text-white lg:size-7">
                <Check size={16} strokeWidth={2.5} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[12px] leading-tight font-semibold text-white lg:text-[11px]">
                  Arsh
                </span>
                <span className="block text-[10px] leading-tight text-white/70">
                  Counted
                </span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

export default OneVoteCard;
