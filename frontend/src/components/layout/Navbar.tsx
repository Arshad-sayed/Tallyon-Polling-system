import { useState } from "react";

import tallyonIcon from "@/assets/brand/tallyon-people-icon.svg";
import { Button } from "@/components/ui/button";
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

const authButtonClass =
  "h-10 rounded-md bg-blue-600 px-5 text-sm font-semibold text-white shadow-none hover:bg-blue-500 focus-visible:border-blue-400 focus-visible:ring-blue-400/40";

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

  return (
    <Navbar className="font-primary text-white">
      <NavBody>
        <TallyonLogo />
        <NavItems items={navLinks} />
        <div className="relative z-20 ml-auto hidden items-center lg:flex">
          <MagneticButton>
            <Button type="button" className={authButtonClass}>
              Login with Authbase
            </Button>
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
              <Button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className={`${authButtonClass} mt-2 h-10 w-full`}
              >
                Login with Authbase
              </Button>
            </MagneticButton>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}

export default TallyonNavbar;
