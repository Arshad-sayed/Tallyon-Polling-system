import { useEffect, useRef, useState } from "react";
import { Check, Copy, Link2 } from "lucide-react";

import { useSound } from "@/lib/sound";
import { copySound } from "@/lib/sounds/copy";
import { cn } from "@/lib/utils";

interface SharePollLinkProps {
  pollId: string;
}

async function writeToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();

    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      document.body.removeChild(textarea);
    }
  }
}

function SharePollLink({ pollId }: SharePollLinkProps) {
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const playCopySound = useSound(copySound);

  const shareUrl = `${window.location.origin}/polls/${pollId}`;

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const didCopy = await writeToClipboard(shareUrl);
    if (!didCopy) return;

    playCopySound();
    setCopied(true);
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => {
      resetTimerRef.current = null;
      setCopied(false);
    }, 1800);
  };

  return (
    <section
      aria-label="Shareable poll link"
      className="rounded-xl border border-border bg-card p-5 text-card-foreground shadow-[0_3px_6px_-4px_rgba(15,23,42,0.16)] dark:shadow-[0_3px_6px_-4px_rgba(0,0,0,0.5)]"
    >
      <div className="flex items-center gap-2 text-muted-foreground">
        <Link2 aria-hidden="true" className="size-4" />
        <h2 className="text-sm font-medium">Share poll</h2>
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-background/60 py-1.5 pr-1.5 pl-3">
        <code className="min-w-0 flex-1 truncate font-mono text-xs text-foreground">
          {shareUrl}
        </code>

        <div className="group relative shrink-0">
          <button
            type="button"
            data-sound="none"
            aria-label="Copy poll link"
            onClick={() => void handleCopy()}
            className="relative inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Copy
              aria-hidden="true"
              className={cn(
                "absolute size-4 transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                copied
                  ? "scale-25 opacity-0 blur-[4px]"
                  : "scale-100 opacity-100 blur-0",
              )}
            />
            <Check
              aria-hidden="true"
              className={cn(
                "absolute size-4 transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                copied
                  ? "scale-100 opacity-100 blur-0"
                  : "scale-25 opacity-0 blur-[4px]",
              )}
            />
          </button>

          <span
            role="status"
            className={cn(
              "pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-full border border-border bg-popover px-2.5 py-1 text-xs font-medium whitespace-nowrap text-popover-foreground shadow-sm transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              copied
                ? "translate-y-0 opacity-100"
                : "-translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100",
            )}
          >
            {copied ? "Copied" : "Copy"}
          </span>
        </div>
      </div>
    </section>
  );
}

export default SharePollLink;
