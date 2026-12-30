"use client";

import "lenis/dist/lenis.css";

import type { LenisOptions } from "lenis";
import { ReactLenis, useLenis } from "lenis/react";
import { type ReactNode, useEffect, useState } from "react";

const NAVBAR_OFFSET = 80;

const LENIS_OPTIONS = {
  autoRaf: true,
  smoothWheel: true,
  syncTouch: true,
  syncTouchLerp: 0.1,
  touchInertiaExponent: 1.5,
  touchMultiplier: 1,
  respectReducedMotion: true,
  duration: 0.8,
} satisfies LenisOptions;

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  return prefersReducedMotion;
}

function AnchorLinks() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest<HTMLAnchorElement>('a[href*="#"]');
      if (
        !anchor ||
        (anchor.target && anchor.target !== "_self") ||
        anchor.hasAttribute("download")
      ) {
        return;
      }

      const url = new URL(anchor.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        !url.hash ||
        url.hash === "#"
      ) {
        return;
      }

      let id = url.hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        // Keep the raw hash if it is not valid URI encoding.
      }

      const section = document.getElementById(id);
      if (!section) return;

      event.preventDefault();
      lenis.scrollTo(section, { offset: -NAVBAR_OFFSET });

      if (window.location.hash !== url.hash) {
        window.history.pushState(null, "", url.hash);
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      {children}
      <AnchorLinks />
    </ReactLenis>
  );
}

export default SmoothScroll;
