import { MotionConfig, motion, useReducedMotion } from "motion/react";

import AnalyticsCard from "./why-tallyon/AnalyticsCard";
import NoLoginCard from "./why-tallyon/NoLoginCard";
import OneVoteCard from "./why-tallyon/OneVoteCard";
import RealTimeCard from "./why-tallyon/RealTimeCard";
import {
  cardRevealDelay,
  containerVariants,
  tileTransition,
  tileVariants,
} from "./why-tallyon/motion";

function WhyTallyon() {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <section
      id="why-tallyon"
      aria-labelledby="why-tallyon-heading"
      className="font-primary relative w-full pt-20 pb-16 text-neutral-950 sm:pt-12 sm:pb-20"
    >
      <MotionConfig reducedMotion="user">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="relative mx-auto w-full max-w-6xl px-5 sm:px-6 lg:max-w-[944px]"
        >
          <motion.div
            variants={tileVariants}
            transition={tileTransition}
            className="max-w-2xl"
          >
            <h2
              id="why-tallyon-heading"
              className="text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.035em] text-black lg:text-[40px]"
              style={{ fontFamily: '"Jost", sans-serif' }}
            >
              Why Tallyon?
            </h2>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2 lg:mx-auto lg:mt-8 lg:w-full lg:max-w-[896px] lg:auto-rows-[minmax(220px,auto)] lg:grid-cols-12 lg:gap-3">
            <RealTimeCard
              revealDelay={cardRevealDelay(0)}
              reducedMotion={reducedMotion}
              className="min-h-[440px] md:col-span-2 lg:row-span-2 lg:col-span-5 lg:min-h-0"
            />
            <NoLoginCard
              revealDelay={cardRevealDelay(1)}
              reducedMotion={reducedMotion}
              className="min-h-[300px] md:col-span-1 lg:col-span-7 lg:min-h-0"
            />
            <AnalyticsCard
              revealDelay={cardRevealDelay(2)}
              reducedMotion={reducedMotion}
              className="min-h-[260px] md:col-span-1 lg:col-span-4 lg:min-h-0"
            />
            <OneVoteCard
              revealDelay={cardRevealDelay(3)}
              reducedMotion={reducedMotion}
              className="min-h-[240px] md:col-span-2 lg:col-span-3 lg:min-h-0"
            />
          </div>
        </motion.div>
      </MotionConfig>
    </section>
  );
}

export default WhyTallyon;
