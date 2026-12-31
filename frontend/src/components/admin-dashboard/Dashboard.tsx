import { useCallback, useRef, useState } from "react";
import { useReducedMotion, type Variants } from "motion/react";

import CreatePollButton from "@/components/admin-dashboard/CreatePollButton";
import DashboardStats from "@/components/admin-dashboard/DashboardStats";
import RecentPolls from "@/components/admin-dashboard/RecentPolls";
import { TallyonLogo } from "@/components/layout/TallyonLogo";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { SoundToggle } from "@/components/ui/sound";
import { TextAnimate } from "@/components/ui/text-animate";
import { useSound } from "@/lib/sound";
import { revealSound } from "@/lib/sounds/reveal";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark";

const TEXT_ANIMATION_DURATION = 0.4;

const reducedMotionItemVariants: Variants = {
  hidden: { opacity: 1, y: 0, filter: "blur(0px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0 },
  },
  exit: { opacity: 0, transition: { duration: 0 } },
};

function getInitialTheme(): Theme {
  try {
    return localStorage.getItem("theme") === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function Dashboard() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [headingAnimationComplete, setHeadingAnimationComplete] =
    useState(false);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const playRevealSound = useSound(revealSound);

  const handleHeadingAnimationComplete = useCallback(() => {
    setHeadingAnimationComplete(true);
  }, []);

  const handleThemeChange = (nextTheme: Theme) => {
    setTheme(nextTheme);
    playRevealSound();
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {
      // The theme still applies for this session if storage is unavailable.
    }
  };

  return (
    <div
      ref={dashboardRef}
      className={cn(
        "min-h-svh bg-background font-primary text-foreground",
        theme === "dark" && "dark",
      )}
    >
      <header className="bg-background">
        <div className="mx-auto w-full max-w-7xl px-5 py-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <TallyonLogo
              textClassName="text-neutral-950 dark:text-white"
              linkClassName="focus-visible:outline-neutral-950/60 dark:focus-visible:outline-white/60"
            />

            <div className="flex shrink-0 items-center">
              <div className="flex items-center gap-0.5 rounded-full border border-border bg-card p-1 shadow-sm">
                <AnimatedThemeToggler
                  theme={theme}
                  onThemeChange={handleThemeChange}
                  themeTargetRef={dashboardRef}
                  data-sound="none"
                  aria-label={
                    theme === "dark"
                      ? "Switch to light mode"
                      : "Switch to dark mode"
                  }
                  className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-[18px]"
                />
                <SoundToggle className="size-9 rounded-full text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring" />
              </div>
            </div>
          </div>

          <div className="mt-6 min-w-0">
            <TextAnimate
              as="h1"
              animation="blurInUp"
              by="word"
              duration={TEXT_ANIMATION_DURATION}
              startOnView={false}
              once
              variants={
                prefersReducedMotion ? reducedMotionItemVariants : undefined
              }
              onAnimationComplete={handleHeadingAnimationComplete}
              className="font-heading text-[26px] leading-tight font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              Dashboard
            </TextAnimate>
            <TextAnimate
              as="p"
              animation="blurInUp"
              by="word"
              duration={TEXT_ANIMATION_DURATION}
              startOnView={false}
              once
              animate={headingAnimationComplete ? "show" : "hidden"}
              variants={
                prefersReducedMotion ? reducedMotionItemVariants : undefined
              }
              className="mt-0.5 text-sm text-muted-foreground"
            >
              Manage and track your polls
            </TextAnimate>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-5 pb-10 sm:px-6 lg:px-8">
        <DashboardStats />
        <div className="mt-4 flex justify-end">
          <CreatePollButton />
        </div>
        <RecentPolls />
      </main>
    </div>
  );
}

export default Dashboard;
