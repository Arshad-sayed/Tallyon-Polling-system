import { Check, Link2 } from "lucide-react";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

import {
  BENTO_CARD_CLASSES,
  chipInVariants,
  tileTransition,
  tileVariants,
  type BentoCardProps,
} from "./motion";

const PARTICIPANTS = ["Maya", "Jon", "Priya"] as const;

function NoLoginCard({ revealDelay, reducedMotion, className }: BentoCardProps) {
  return (
    <motion.article
      variants={tileVariants}
      transition={tileTransition}
      whileHover={{ y: -6 }}
      className={cn(
        BENTO_CARD_CLASSES,
        "border-[#0A1226]/10 bg-[#F1E7D7] text-[#0A1226] shadow-[0_22px_50px_-34px_rgba(10,18,38,0.4)] hover:shadow-[0_30px_58px_-30px_rgba(10,18,38,0.45)]",
        className,
      )}
    >
      <h3
        className="text-[22px] leading-[1.15] font-medium tracking-[-0.02em] text-[#0A1226] sm:text-[26px] lg:text-[20px]"
        style={{ fontFamily: '"Jost", sans-serif' }}
      >
        No participant login
      </h3>
      <p className="mt-2 max-w-[40ch] text-[14px] leading-relaxed text-[#0A1226]/65">
        Share a link. People join and vote in seconds.
      </p>

      <div className="mt-7 flex flex-1 flex-col justify-end gap-4 lg:mt-5 lg:gap-3 xl:flex-row xl:items-center">
        <motion.div
          variants={chipInVariants}
          custom={revealDelay + 0.3}
          initial={reducedMotion ? false : "hidden"}
          animate="visible"
          className="flex min-w-0 items-center gap-3 rounded-2xl bg-white px-3.5 py-3 shadow-[inset_0_0_0_1px_rgba(10,18,38,0.06),0_14px_28px_-22px_rgba(10,18,38,0.35)] lg:gap-2.5 lg:rounded-xl lg:px-3 lg:py-2 xl:w-[160px] xl:flex-none"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#E9F1FF] text-[#2563EB] lg:size-8">
            <Link2 size={16} strokeWidth={2} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-[0.14em] text-[#0A1226]/45 uppercase lg:text-[10px]">
              Poll link
            </p>
            <p className="truncate text-[13px] font-medium text-[#0A1226] lg:text-[12px]">
              tallyon.poll
            </p>
          </div>
        </motion.div>

        <span
          aria-hidden="true"
          className="hidden h-px flex-1 bg-[#0A1226]/15 xl:block"
        />

        <div className="flex flex-wrap gap-2 lg:gap-1.5 xl:flex-none">
          {PARTICIPANTS.map((name, index) => (
            <motion.div
              key={name}
              variants={chipInVariants}
              custom={revealDelay + 0.42 + index * 0.09}
              initial={reducedMotion ? false : "hidden"}
              animate="visible"
              className="flex shrink-0 items-center gap-2 rounded-full bg-[#0A1226] py-1.5 pr-2.5 pl-1.5 text-white shadow-[0_10px_20px_-14px_rgba(10,18,38,0.8)] lg:gap-1.5 lg:py-1 lg:pr-2 lg:pl-1"
            >
              <span className="grid size-7 place-items-center rounded-full bg-[#2563EB] text-[11px] font-semibold lg:size-6 lg:text-[10px]">
                {name[0]}
              </span>
              <span className="text-[12px] font-medium lg:text-[11px]">{name}</span>
              <Check
                size={12}
                strokeWidth={2.5}
                className="text-[#93C5FD]"
                aria-hidden="true"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default NoLoginCard;
