import type { Variants } from "motion/react";

export const REVEAL_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export const CARD_REVEAL_START = 0.18;
export const CARD_REVEAL_STAGGER = 0.1;

export const cardRevealDelay = (index: number) =>
  CARD_REVEAL_START + index * CARD_REVEAL_STAGGER;

export const BENTO_CARD_CLASSES =
  "group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[26px] border p-6 transition-[box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:rounded-[30px] sm:p-7 lg:rounded-[20px] lg:p-5";

export const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export const tileVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.95,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

export const tileTransition = {
  type: "spring",
  stiffness: 120,
  damping: 16,
} as const;

export const barGrowVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: (delay: number = 0) => ({
    scaleX: 1,
    transition: {
      duration: 0.9,
      ease: REVEAL_EASE,
      delay,
    },
  }),
};

export const columnGrowVariants: Variants = {
  hidden: { scaleY: 0 },
  visible: (delay: number = 0) => ({
    scaleY: 1,
    transition: {
      duration: 0.75,
      ease: REVEAL_EASE,
      delay,
    },
  }),
};

export const chipInVariants: Variants = {
  hidden: { opacity: 0, y: 8, scale: 0.96 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: REVEAL_EASE,
      delay,
    },
  }),
};

export type BentoCardProps = {
  revealDelay: number;
  reducedMotion: boolean;
  className?: string;
};
