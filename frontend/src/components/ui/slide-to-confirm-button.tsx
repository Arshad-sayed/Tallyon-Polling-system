import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

const THUMB_SIZE = 48;
const TRACK_PADDING = 4;
const CONFIRM_THRESHOLD = 0.9;

type ConfirmResult = boolean | void | Promise<boolean | void>;

export interface SlideToConfirmButtonProps {
  label?: string;
  confirmedLabel?: string;
  onConfirm: () => ConfirmResult;
  disabled?: boolean;
  className?: string;
}

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-5"
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.2"
        d="m5 12.5 4.5 4.5L19 7.5"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-5"
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.2"
        d="M5 12h14m-5-5 5 5-5 5"
      />
    </svg>
  );
}

export function SlideToConfirmButton({
  label = "Slide to confirm",
  confirmedLabel = "Confirmed",
  onConfirm,
  disabled = false,
  className,
}: SlideToConfirmButtonProps) {
  const [progress, setProgress] = useState(0);
  const [travel, setTravel] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const dragRef = useRef<{ pointerId: number; startX: number; startProgress: number } | null>(
    null,
  );
  const busyRef = useRef(false);
  const confirmedRef = useRef(false);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setTravel(Math.max(0, track.clientWidth - THUMB_SIZE - TRACK_PADDING * 2));
  }, []);

  useEffect(() => {
    measure();
    const track = trackRef.current;
    if (!track) return;

    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [measure]);

  const setPosition = useCallback((next: number) => {
    const clamped = Math.min(1, Math.max(0, next));
    progressRef.current = clamped;
    setProgress(clamped);
  }, []);

  const confirm = useCallback(async () => {
    if (disabled || busyRef.current || confirmedRef.current) return;

    busyRef.current = true;
    setBusy(true);
    setPosition(1);

    try {
      const result = await onConfirm();
      if (result === false) {
        confirmedRef.current = false;
        setConfirmed(false);
        setPosition(0);
      } else {
        confirmedRef.current = true;
        setConfirmed(true);
      }
    } catch {
      confirmedRef.current = false;
      setConfirmed(false);
      setPosition(0);
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }, [disabled, onConfirm, setPosition]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (disabled || busy || confirmed || event.button !== 0) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startProgress: progressRef.current,
    };
    setDragging(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId || travel <= 0) return;

    setPosition(drag.startProgress + (event.clientX - drag.startX) / travel);
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    dragRef.current = null;
    setDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (!cancelled && progressRef.current >= CONFIRM_THRESHOLD) {
      void confirm();
    } else {
      setPosition(0);
    }
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    endDrag(event, false);
  };

  const handlePointerCancel = (event: PointerEvent<HTMLDivElement>) => {
    endDrag(event, true);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled || busy) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!confirmed) void confirm();
      return;
    }

    if (confirmed) return;

    if (event.key === "End") {
      event.preventDefault();
      void confirm();
    } else if (event.key === "Home" || event.key === "Escape") {
      event.preventDefault();
      setPosition(0);
    } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = progressRef.current + 0.1;
      if (next >= 1) void confirm();
      else setPosition(next);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      setPosition(progressRef.current - 0.1);
    }
  };

  const transition =
    prefersReducedMotion || dragging
      ? "none"
      : "transform 320ms cubic-bezier(0.32, 0.72, 0, 1), width 220ms cubic-bezier(0.32, 0.72, 0, 1)";

  const fillWidth = THUMB_SIZE + progress * travel;

  return (
    <div
      ref={trackRef}
      data-slot="slide-to-confirm"
      className={cn(
        "relative h-14 w-full overflow-hidden rounded-full border bg-muted/60 transition-colors duration-200 select-none",
        confirmed
          ? "border-emerald-500/40 bg-emerald-500/10"
          : "border-border",
        disabled && "opacity-60",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-1 left-1 rounded-full",
          confirmed
            ? "bg-emerald-500/20"
            : "bg-gradient-to-r from-foreground/5 via-foreground/10 to-foreground/15",
        )}
        style={{
          width: `${fillWidth}px`,
          maxWidth: "calc(100% - 8px)",
          transition,
        }}
      >
        <span className="absolute top-1/2 -right-1 size-10 -translate-y-1/2 rounded-full bg-current opacity-[0.06] blur-md" />
      </div>

      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 flex items-center justify-center px-14 text-sm font-medium transition-opacity duration-200",
          confirmed
            ? "text-emerald-700 dark:text-emerald-400"
            : "text-muted-foreground",
        )}
        style={{ opacity: confirmed ? 1 : Math.max(0.35, 1 - progress * 0.75) }}
      >
        {confirmed ? confirmedLabel : label}
      </span>

      <div
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        aria-valuetext={confirmed ? confirmedLabel : `${Math.round(progress * 100)}%`}
        aria-disabled={disabled || busy || undefined}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onKeyDown={handleKeyDown}
        className={cn(
          "absolute top-1 left-1 flex size-12 items-center justify-center rounded-full shadow-lg outline-none",
          "touch-none focus-visible:ring-3 focus-visible:ring-ring/60",
          confirmed
            ? "bg-emerald-600 text-white"
            : "bg-green-500 text-neutral-950 dark:text-white",
          !disabled && !confirmed && !busy && "cursor-grab active:cursor-grabbing",
          busy && "opacity-80",
        )}
        style={{
          transform: `translate3d(${progress * travel}px, 0, 0)`,
          transition,
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
        >
          <span className="absolute -top-2 -left-1 size-7 rounded-full bg-white/25 blur-[2px]" />
          <span className="absolute -right-2 -bottom-2 size-8 rounded-full bg-black/15 blur-[2px]" />
          <span className="absolute inset-x-1 top-1 h-2 rounded-full bg-white/25 blur-[1px]" />
        </span>
        <span className="relative flex items-center justify-center">
          {confirmed ? <CheckIcon /> : <ArrowIcon />}
        </span>
      </div>
    </div>
  );
}

export default SlideToConfirmButton;
