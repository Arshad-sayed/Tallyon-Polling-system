import { lazy, Suspense } from "react";
import { Check } from "lucide-react";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

import {
  BENTO_CARD_CLASSES,
  barGrowVariants,
  chipInVariants,
  tileTransition,
  tileVariants,
  type BentoCardProps,
} from "./motion";

const BackgroundCubesGrid = lazy(() =>
  import("@/components/ui/background-cubes-grid").then((module) => ({
    default: module.BackgroundCubesGrid,
  })),
);

const POLL_OPTIONS = [
  { label: "Rooftop", value: 46, fill: "bg-black" },
  { label: "Library", value: 32, fill: "bg-black" },
  { label: "Cafe", value: 22, fill: "bg-black" },
] as const;

function RealTimeCard({
  revealDelay,
  reducedMotion,
  className,
}: BentoCardProps) {
  return (
    <motion.article
      variants={tileVariants}
      transition={tileTransition}
      whileHover={{ y: -6 }}
      className={cn(
        BENTO_CARD_CLASSES,
        "border-[#0A1226]/10 bg-white text-[#0A1226] shadow-[0_24px_60px_-36px_rgba(0,0,0,0.85)] hover:shadow-[0_32px_70px_-32px_rgba(0,0,0,0.9)]",
        className,
      )}
    >
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-white"
          />
        }
      >
        <BackgroundCubesGrid
          cellSize={68}
          gap={0.035}
          topColor="#ffffff"
          leftColor="#f2f2f2"
          rightColor="#e6e6e6"
          amplitude={0.4}
          speed={5}
          idleDelay={2.5}
          glowColor="#ffffff"
          glow={0.15}
          className="pointer-events-none"
        />
      </Suspense>

      <div className="relative z-10 flex flex-1 flex-col">
        <h3
          className="text-[22px] leading-[1.15] font-medium tracking-[-0.02em] text-[#0A1226] sm:text-[26px] lg:text-[20px]"
          style={{ fontFamily: '"Jost", sans-serif' }}
        >
          Real-time updates
        </h3>

        <div className="relative mt-8 flex flex-1 flex-col justify-end lg:mt-6">
          <div className="relative rounded-[22px] border border-white/10 bg-[#2563EB] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:p-5 lg:rounded-[18px] lg:p-4">
            <motion.div
              variants={chipInVariants}
              custom={revealDelay + 0.95}
              initial={reducedMotion ? false : "hidden"}
              animate="visible"
              className="absolute -top-3.5 right-4 z-20 flex items-center gap-1.5 rounded-full bg-black px-3 py-1.5 text-[11px] font-semibold text-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.65)] lg:-top-3 lg:right-3 lg:gap-1 lg:px-2.5 lg:py-1 lg:text-[10px]"
            >
              <Check size={12} strokeWidth={2.5} aria-hidden="true" />
              New vote
            </motion.div>

            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] font-medium tracking-[0.18em] text-white uppercase lg:text-[10px]">
                Team poll
              </p>
            </div>

            <p
              className="mt-3 text-[19px] leading-snug font-medium text-white lg:mt-2 lg:text-[16px]"
              style={{ fontFamily: '"Jost", sans-serif' }}
            >
              Where should we meet?
            </p>

            <div className="mt-5 space-y-3 lg:mt-3 lg:space-y-2">
              {POLL_OPTIONS.map((option, index) => (
                <div
                  key={option.label}
                  className="relative h-10 overflow-hidden rounded-xl bg-white/[0.06] lg:h-8 lg:rounded-lg"
                >
                  <motion.div
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-y-0 left-0 origin-left rounded-xl",
                      option.fill,
                    )}
                    style={{ width: `${option.value}%` }}
                    variants={barGrowVariants}
                    custom={revealDelay + 0.35 + index * 0.1}
                    initial={reducedMotion ? false : "hidden"}
                    animate="visible"
                  />
                  <div className="relative z-10 flex h-full items-center justify-between px-3.5 text-[13px] font-medium text-white lg:px-3 lg:text-[12px]">
                    <span>{option.label}</span>
                    <span className="tabular-nums">{option.value}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default RealTimeCard;
