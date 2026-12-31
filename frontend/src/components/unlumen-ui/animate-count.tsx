"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

export const ANIMATE_COUNT_DURATION_MS = 3000;

const EASING = [0.65, 0, 0.35, 1] as const;
const ROLL_CYCLES = 1;

interface AnimateCountProps {
  children: number;
  animate?: boolean;
  className?: string;
}

interface RollingNumberProps {
  from: string;
  to: string;
  onComplete: () => void;
}

function RollingNumber({ from, to, onComplete }: RollingNumberProps) {
  const completedColumns = useRef(0);
  const columnCount = Math.max(from.length, to.length);
  const startDigits = from.padStart(columnCount, "0").split("");
  const endDigits = to.padStart(columnCount, "0").split("");

  const columns = startDigits.map((startDigit, index) => {
    const start = Number(startDigit);
    const end = Number(endDigits[index]);
    // Alternate columns so neighbouring digits roll in opposite directions.
    const direction = index % 2 === 0 ? 1 : -1;
    const distance =
      direction === 1 ? (end - start + 10) % 10 : (start - end + 10) % 10;
    const steps = distance + 10 * ROLL_CYCLES;
    const cells = Array.from({ length: steps + 1 }, (_, step) =>
      direction === 1 ? (start + step) % 10 : (end + step) % 10,
    );

    return { index, direction, steps, cells };
  });

  const handleColumnComplete = () => {
    completedColumns.current += 1;
    if (completedColumns.current === columns.length) onComplete();
  };

  return (
    <span aria-hidden="true" className="inline-flex items-center">
      {columns.map(({ index, direction, steps, cells }) => (
        <span
          key={index}
          className="inline-block h-[1em] overflow-hidden align-top"
        >
          <motion.span
            className="flex flex-col"
            initial={{ y: direction === 1 ? "0em" : `-${steps}em` }}
            animate={{ y: direction === 1 ? `-${steps}em` : "0em" }}
            transition={{
              duration: ANIMATE_COUNT_DURATION_MS / 1000,
              ease: EASING,
            }}
            onAnimationComplete={handleColumnComplete}
          >
            {cells.map((digit, cellIndex) => (
              <span
                key={cellIndex}
                className="flex h-[1em] items-center justify-center leading-none"
              >
                {digit}
              </span>
            ))}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function AnimateCount({
  children: count,
  animate = true,
  className,
}: AnimateCountProps) {
  const previousCount = useRef(count);
  const rollId = useRef(0);
  const [roll, setRoll] = useState<{
    id: number;
    from: string;
    to: string;
  } | null>(null);

  useEffect(() => {
    if (!animate) {
      previousCount.current = count;
      setRoll(null);
      return;
    }

    if (previousCount.current === count) return;

    const from = previousCount.current;
    previousCount.current = count;
    rollId.current += 1;
    setRoll({ id: rollId.current, from: String(from), to: String(count) });
  }, [count, animate]);

  return (
    <div
      className={cn(
        "inline-flex items-center tabular-nums tracking-tight",
        className,
      )}
    >
      <span className="sr-only">{count}</span>
      {roll ? (
        <RollingNumber
          key={roll.id}
          from={roll.from}
          to={roll.to}
          onComplete={() =>
            setRoll((current) => (current?.id === roll.id ? null : current))
          }
        />
      ) : (
        <span aria-hidden="true">{count}</span>
      )}
    </div>
  );
}

export { AnimateCount, type AnimateCountProps };
