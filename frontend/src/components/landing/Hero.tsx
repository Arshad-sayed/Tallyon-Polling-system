import { BorderBeam } from "border-beam";

import Navbar from "../layout/Navbar";
import PollPreviewCard from "./PollPreviewCard";
import WhyTallyon from "./WhyTallyon";

const badgeBeamCss = `
  @property --tallyon-beam-angle-{id} {
    syntax: "<angle>";
    initial-value: 0deg;
    inherits: false;
  }

  [data-beam="{id}"],
  [data-beam="{id}"][data-active],
  [data-beam="{id}"][data-fading] {
    animation: none !important;
    overflow: hidden;
  }

  [data-beam="{id}"]::before,
  [data-beam="{id}"] [data-beam-bloom] {
    display: none !important;
  }

  [data-beam="{id}"][data-active]::after,
  [data-beam="{id}"][data-fading]::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    padding: 1px;
    background: conic-gradient(
      from var(--tallyon-beam-angle-{id}),
      transparent 0deg,
      transparent 250deg,
      #ff5f6d 278deg,
      #ffd166 300deg,
      #4dd4ff 322deg,
      #8b5cf6 344deg,
      transparent 360deg
    );
    -webkit-mask:
      linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask:
      linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    mask-composite: exclude;
    clip-path: inset(0 round 9999px);
    pointer-events: none;
    z-index: 2;
    opacity: calc(var(--beam-strength, 1) * 0.95);
    animation: tallyon-beam-spin-{id} 3.4s linear infinite !important;
  }

  @keyframes tallyon-beam-spin-{id} {
    from { --tallyon-beam-angle-{id}: 0deg; }
    to { --tallyon-beam-angle-{id}: 360deg; }
  }

  @media (prefers-reduced-motion: reduce) {
    [data-beam="{id}"][data-active]::after,
    [data-beam="{id}"][data-fading]::after {
      animation: none !important;
    }
  }
`;

function Hero({ onCreatePoll }: { onCreatePoll: () => void }) {
  return (
    <section className="relative isolate w-full overflow-hidden bg-white [color-scheme:only_light]">
      <style>{`
        .hero-gradient {
          background-image: radial-gradient(ellipse 163% 100% at 50% 0%,
            #000000 0%,
            #000000 1.5%,
            #000001 3.5%,
            #000102 5.5%,
            #000103 8%,
            #010204 10%,
            #010206 12.5%,
            #010308 15%,
            #01040b 17%,
            #020610 19.5%,
            #030816 22%,
            #030a1d 24.5%,
            #040d26 27%,
            #051030 29.5%,
            #07143a 32%,
            #081846 34.5%,
            #0a1d55 37%,
            #0c2465 39.5%,
            #0f2b76 42%,
            #113389 44.5%,
            #143b9e 47%,
            #1845b5 49.5%,
            #1c4fcb 52%,
            #2059dd 55%,
            #2663e8 58%,
            #2e6cee 61%,
            #3876f1 64%,
            #457ff3 67%,
            #538af5 70%,
            #6396f6 72.5%,
            #76a3f8 75%,
            #8bb2f9 77.5%,
            #a2c1fa 80%,
            #b8d0fb 82.5%,
            #cedffc 85%,
            #e2ecfe 87.5%,
            #f2f7fe 90%,
            #ffffff 92.5%,
            #ffffff 100%);
        }
      `}</style>
      <div className="relative">
        <div
          aria-hidden="true"
          className="hero-gradient pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-soft-light"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
        <Navbar />
        <div className="pointer-events-none absolute left-1/2 top-24 z-10 -translate-x-1/2 px-4">
          <BorderBeam
            size="line"
            colorVariant="colorful"
            strength={0.7}
            borderRadius={9999}
            css={badgeBeamCss}
            className="inline-block rounded-full shadow-[0_0_18px_rgba(59,130,246,0.18),0_0_30px_rgba(139,92,246,0.10)]"
          >
            <div className="font-primary rounded-full border border-white/15 bg-[linear-gradient(110deg,rgba(6,16,33,0.82)_0%,rgba(11,34,72,0.72)_50%,rgba(36,24,70,0.72)_100%)] px-5 py-2 text-[13px] leading-none font-medium whitespace-nowrap text-white sm:text-sm">
              Host a poll with Tallyon
            </div>
          </BorderBeam>
        </div>
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-5 pt-40 text-center sm:px-6 sm:pt-44">
          <h1
            className="text-balance whitespace-nowrap text-[clamp(1.375rem,7vw,1.75rem)] leading-[1.12] font-bold tracking-[-0.03em] text-white sm:text-[clamp(1.75rem,4vw,2.75rem)]"
            style={{ fontFamily: '"Jost", sans-serif' }}
          >
            Curious what people think?
          </h1>
          <p
            className="mt-3 text-[clamp(1.375rem,7vw,1.75rem)] leading-[1.12] font-semibold tracking-[-0.02em] text-[#93C5FD] sm:mt-4 sm:text-[clamp(1.75rem,4vw,2.75rem)]"
            style={{ fontFamily: '"Jost", sans-serif' }}
          >
            Just ask.
          </p>
          <div className="mt-8 w-full sm:mt-10">
            <PollPreviewCard onCreatePoll={onCreatePoll} />
          </div>
        </div>
      </div>
      <WhyTallyon />
    </section>
  );
}

export default Hero;
