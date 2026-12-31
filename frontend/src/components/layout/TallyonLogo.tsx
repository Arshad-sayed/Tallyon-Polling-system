import tallyonIcon from "@/assets/brand/tallyon-people-icon.svg";
import { cn } from "@/lib/utils";

interface TallyonLogoProps {
  /** Wordmark colour classes. Defaults to the white wordmark used on the hero. */
  textClassName?: string;
  /** Focus outline classes for the link. */
  linkClassName?: string;
}

export function TallyonLogo({
  textClassName = "text-white",
  linkClassName = "focus-visible:outline-white/60",
}: TallyonLogoProps) {
  return (
    <a
      href="/"
      aria-label="Tallyon home"
      data-sound="none"
      className={cn(
        "relative z-20 flex shrink-0 items-center gap-2 whitespace-nowrap focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4",
        linkClassName,
      )}
    >
      <img
        src={tallyonIcon}
        alt=""
        className="size-7 shrink-0 md:size-8"
      />
      <span
        className={cn(
          "text-[18px] leading-none font-semibold md:text-[20px]",
          textClassName,
        )}
        style={{ fontFamily: '"Jost", sans-serif' }}
      >
        Tallyon
      </span>
    </a>
  );
}

export default TallyonLogo;
