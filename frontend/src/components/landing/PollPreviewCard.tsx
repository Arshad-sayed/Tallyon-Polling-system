import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

import { generate } from "@/lib/transitions-ui-generation/ui-generation";
import { GlossyActionButton } from "@/components/ui/glossy-action-button";

const POLL_OPTIONS = [
  { label: "Morning", value: 62 },
  { label: "Evening", value: 38 },
] as const;

const PROGRESS_START_DELAY = 1.3;
const PROGRESS_DURATION = 1.2;
const PROGRESS_STAGGER = 0.15;
const BAR_SPRING = {
  type: "spring",
  duration: PROGRESS_DURATION,
  bounce: 0.12,
} as const;

const LIKE_PILL_STYLE = {
  backgroundColor: "#181818",
  color: "#ffffff",
  boxShadow:
    "0 1px 3px 0 rgba(0, 0, 0, 0.04), inset 0 1px 0 0 rgba(255, 255, 255, 0.04), inset 0 0 0 1px rgba(0, 0, 0, 0.06), inset 0 -1px 0 0 rgba(0, 0, 0, 0.06), inset 0 0 0 1px rgba(196, 196, 196, 0.08)",
} as const;

type OptionRowProps = {
  label: string;
  value: number;
  index: number;
  reducedMotion: boolean;
  started: boolean;
};

function OptionRow({
  label,
  value,
  index,
  reducedMotion,
  started,
}: OptionRowProps) {
  const fill = useMotionValue(value / 100);
  const count = useMotionValue(value);
  const rounded = useTransform(count, (latest) =>
    Math.min(value, Math.max(0, Math.round(latest))),
  );

  useEffect(() => {
    if (reducedMotion) {
      fill.set(value / 100);
      count.set(value);
      return;
    }

    if (!started) {
      fill.set(value / 100);
      count.set(value);
      return;
    }

    fill.set(0);
    count.set(0);

    const delay = PROGRESS_START_DELAY + index * PROGRESS_STAGGER;
    const fillControls = animate(fill, value / 100, {
      ...BAR_SPRING,
      delay,
    });
    const countControls = animate(count, value, {
      ...BAR_SPRING,
      delay,
    });

    return () => {
      fillControls.stop();
      countControls.stop();
    };
  }, [count, fill, index, reducedMotion, started, value]);

  return (
    <div className="relative">
      <div
        className="relative flex h-9 items-center justify-between gap-2 overflow-hidden rounded-[50px] px-3 py-2 text-[13px] leading-[1.4] font-medium"
        style={LIKE_PILL_STYLE}
      >
        <motion.span
          aria-hidden="true"
          data-t-generate-skip
          className="absolute inset-0 origin-left bg-[#2563EB]"
          style={{ scaleX: fill }}
        />
        <span className="relative z-10 flex w-full items-center justify-between gap-2">
          <span>{label}</span>
          <span className="tabular-nums">
            <motion.span aria-hidden="true">{rounded}</motion.span>
            <span aria-hidden="true">%</span>
            <span className="sr-only">{value}%</span>
          </span>
        </span>
      </div>
    </div>
  );
}

type PollPreviewCardProps = {
  onCreatePoll: () => void;
};

function PollPreviewCard({ onCreatePoll }: PollPreviewCardProps) {
  const articleRef = useRef<HTMLElement>(null);
  const isInView = useInView(articleRef, { once: true, amount: 0.2 });
  const reducedMotion = Boolean(useReducedMotion());
  const [started, setStarted] = useState(false);

  useLayoutEffect(() => {
    if (!isInView || !articleRef.current) return;

    const card = articleRef.current;
    let cancelled = false;
    let run: ReturnType<typeof generate> | undefined;
    let idleHandle: number | undefined;
    let timeoutHandle: number | undefined;
    let loadHandler: (() => void) | undefined;

    const start = async () => {
      if (cancelled) return;
      if (!reducedMotion) {
        try {
          await document.fonts.ready;
        } catch {
          if (cancelled) return;
        }
      }
      if (cancelled || !articleRef.current) return;
      run = generate(card, { variant: "generation" });
      setStarted(true);
    };

    const schedule = () => {
      if (cancelled) return;
      if (typeof window.requestIdleCallback === "function") {
        idleHandle = window.requestIdleCallback(
          () => {
            void start();
          },
          { timeout: 1000 },
        );
      } else {
        timeoutHandle = window.setTimeout(() => {
          void start();
        }, 0);
      }
    };

    if (document.readyState === "complete") {
      schedule();
    } else {
      loadHandler = () => schedule();
      window.addEventListener("load", loadHandler, { once: true });
    }

    return () => {
      cancelled = true;
      if (loadHandler) window.removeEventListener("load", loadHandler);
      if (
        idleHandle !== undefined &&
        typeof window.cancelIdleCallback === "function"
      ) {
        window.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== undefined) window.clearTimeout(timeoutHandle);
      run?.cancel();
    };
  }, [isInView, reducedMotion]);

  return (
    <div className="w-full">
      <article
        ref={articleRef}
        aria-label="Poll preview"
        className="mx-auto w-full max-w-[380px] rounded-[20px] border border-white/25 p-4 backdrop-blur-xl"
        style={{
          fontFamily: '"Jost", sans-serif',
          backgroundColor: "rgba(6, 16, 42, 0.8)",
        }}
      >
        <h2 className="text-[18px] leading-snug font-medium text-white">
          Best time for a team call?
        </h2>
        <div className="mt-4 space-y-2.5">
          {POLL_OPTIONS.map((option, index) => (
            <OptionRow
              key={option.label}
              label={option.label}
              value={option.value}
              index={index}
              reducedMotion={reducedMotion}
              started={started}
            />
          ))}
        </div>
        <GlossyActionButton
          type="button"
          onClick={() => {
            console.log("poll create ");
            onCreatePoll();
          }}
          variant="primary"
          size="lg"
          fullWidth
          withArrow
          className="mt-5"
        >
          Create your own poll
        </GlossyActionButton>
      </article>
    </div>
  );
}

export default PollPreviewCard;
