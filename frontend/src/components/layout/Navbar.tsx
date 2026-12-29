import { useEffect, useState } from "react";

import tallyonIcon from "@/assets/brand/tallyon-people-icon.svg";
import { GlossyActionButton } from "@/components/ui/glossy-action-button";
import { MagneticButton } from "@/components/ui/magnetic-button";
import {
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  Navbar,
  NavBody,
  NavItems,
} from "@/components/ui/resizable-navbar";

const navLinks = [
  { name: "Features", link: "#features" },
  { name: "How it works", link: "#how-it-works" },
  { name: "About", link: "#about" },
];

function TallyonLogo() {
  return (
    <a
      href="/"
      aria-label="Tallyon home"
      className="relative z-20 flex shrink-0 items-center gap-2 whitespace-nowrap focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/60"
    >
      <img
        src={tallyonIcon}
        alt=""
        className="size-7 shrink-0 md:size-8"
      />
      <span
        className="text-[18px] leading-none font-semibold text-white md:text-[20px]"
        style={{ fontFamily: '"Jost", sans-serif' }}
      >
        Tallyon
      </span>
    </a>
  );
}

function TallyonNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPastHeroGradient, setIsPastHeroGradient] = useState(false);

  useEffect(() => {
    const boundary = document.querySelector(".hero-gradient");
    if (!boundary) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsPastHeroGradient(!entry.isIntersecting);
      },
      { threshold: 0 },
    );

    observer.observe(boundary);
    return () => observer.disconnect();
  }, []);

  return (
    <Navbar className="font-primary text-white" hidden={isPastHeroGradient}>
      <NavBody>
        <TallyonLogo />
        <NavItems
          items={navLinks}
          className="static inset-auto flex-none justify-start pl-14"
        />
        <div className="relative z-20 ml-auto hidden items-center lg:flex">
          <MagneticButton>
            <GlossyActionButton type="button" variant="brand" size="sm" withArrow>
              Login with Authbase
            </GlossyActionButton>
          </MagneticButton>
        </div>
      </NavBody>

      <MobileNav>
        <MobileNavHeader>
          <TallyonLogo />
          <MobileNavToggle
            isOpen={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          />
        </MobileNavHeader>

        <MobileNavMenu
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
        >
          {navLinks.map(({ name, link }) => (
            <a
              key={link}
              href={link}
              onClick={() => setIsMenuOpen(false)}
              className="w-full rounded-xl px-3 py-3 text-[15px] font-medium text-[#F3F4F6] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
            >
              {name}
            </a>
          ))}
          <div className="w-full">
            <MagneticButton>
              <GlossyActionButton
                type="button"
                variant="brand"
                size="md"
                fullWidth
                withArrow
                className="mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Login with Authbase
              </GlossyActionButton>
            </MagneticButton>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}

export default TallyonNavbar;
