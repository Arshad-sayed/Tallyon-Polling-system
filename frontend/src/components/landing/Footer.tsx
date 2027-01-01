"use client";

import { motion, useReducedMotion } from "motion/react";


import tallyonIcon from "@/assets/brand/tallyon-people-icon.svg";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { useAuth } from "@/auth/AuthContext";

const ANIMATION_DURATION = 0.6;
const DELAY_INCREMENT = 0.1;
const HOVER_SCALE = 1.1;
const TAP_SCALE = 0.9;
const DELAY_PRODUCT = DELAY_INCREMENT * 2;
const DELAY_COMPANY = DELAY_INCREMENT * 3;

const LINK_CLASS =
  "rounded-sm text-sm text-neutral-600 outline-none transition-colors duration-150 ease-out hover:text-[#2563EB] focus-visible:ring-[3px] focus-visible:ring-[#2563EB]/40 motion-reduce:transition-none";

interface FooterSimpleProps {
  companyName?: string;
  description?: string;
  links?: {
    product?: Array<{ name: string; url: string }>;
    company?: Array<{ name: string; url: string }>;
  };
  social?: {
    github?: string;
    instagram?: string;
    x?: string;
  };
}

export function FooterSimple({
  
  companyName = "Tallyon",
  description = "Make every opinion count. Create a poll, share it, and see what everyone thinks.",
  links = {
    product: [
      { name: "Features", url: "#why-tallyon" },
      { name: "How it works", url: "#why-tallyon" },
      { name: "FAQs", url: "#faq" },
    ],
    company: [
      { name: "About", url: "#about" },
      { name: "Contact", url: "#contact" },
    ],
  },
  social = {
    github: "https://github.com/Arshad-sayed",
    instagram: "https://www.instagram.com/arshad_sayed_03",
    x: "https://x.com/arshad_sayed_03",
  },
}: FooterSimpleProps) {
  const shouldReduceMotion = useReducedMotion();

  const { isAuthenticated, isLoading, logout } = useAuth();

  return (
    <footer className="font-primary border-t border-neutral-200 bg-white text-neutral-950">
      <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-6">
        <motion.div
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: ANIMATION_DURATION }
          }
          viewport={{ once: true }}
          whileInView={
            shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
          }
        >
          
          {/* Company Info */}
          <div className="lg:col-span-2">
            <motion.div
              animate={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
              }
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      delay: DELAY_INCREMENT,
                      duration: ANIMATION_DURATION,
                    }
              }
              viewport={{ once: true }}
              whileInView={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
              }
            >
              <div className="mb-4 flex items-center gap-2">
                <img src={tallyonIcon} alt="" className="size-8 shrink-0" />
                <h2
                  className="font-bold text-2xl text-neutral-950"
                  style={{ fontFamily: '"Jost", sans-serif' }}
                >
                  {companyName}
                </h2>
              </div>
              <p className="mb-6 max-w-md text-sm leading-relaxed text-neutral-600">
                {description}
              </p>

              {/* Social Links */}
              <div className="flex gap-4">
                {social.github ? (
                  <motion.a
                    aria-label="Tallyon on GitHub"
                    className="relative inline-flex size-10 items-center justify-center rounded-sm text-neutral-500 outline-none transition-colors duration-150 ease-out hover:text-[#2563EB] focus-visible:ring-[3px] focus-visible:ring-[#2563EB]/40 motion-reduce:transition-none"
                    href={social.github}
                    rel="noopener noreferrer"
                    target="_blank"
                    whileHover={
                      shouldReduceMotion ? {} : { scale: HOVER_SCALE }
                    }
                    whileTap={shouldReduceMotion ? {} : { scale: TAP_SCALE }}
                  >
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    <span className="sr-only">GitHub</span>
                  </motion.a>
                ) : null}
                {social.instagram ? (
                  <motion.a
                    aria-label="Tallyon on Instagram"
                    className="relative inline-flex size-10 items-center justify-center rounded-sm text-neutral-500 outline-none transition-colors duration-150 ease-out hover:text-[#2563EB] focus-visible:ring-[3px] focus-visible:ring-[#2563EB]/40 motion-reduce:transition-none"
                    href={social.instagram}
                    rel="noopener noreferrer"
                    target="_blank"
                    whileHover={
                      shouldReduceMotion ? {} : { scale: HOVER_SCALE }
                    }
                    whileTap={shouldReduceMotion ? {} : { scale: TAP_SCALE }}
                  >
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.65.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
                    </svg>
                    <span className="sr-only">Instagram</span>
                  </motion.a>
                ) : null}
                {social.x ? (
                  <motion.a
                    aria-label="Tallyon on X"
                    className="relative inline-flex size-10 items-center justify-center rounded-sm text-neutral-500 outline-none transition-colors duration-150 ease-out hover:text-[#2563EB] focus-visible:ring-[3px] focus-visible:ring-[#2563EB]/40 motion-reduce:transition-none"
                    href={social.x}
                    rel="noopener noreferrer"
                    target="_blank"
                    whileHover={
                      shouldReduceMotion ? {} : { scale: HOVER_SCALE }
                    }
                    whileTap={shouldReduceMotion ? {} : { scale: TAP_SCALE }}
                  >
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
                    </svg>
                    <span className="sr-only">X</span>
                  </motion.a>
                ) : null}
              </div>
            </motion.div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-3">
            {links.product ? (
              <motion.div
                animate={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                }
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { delay: DELAY_PRODUCT, duration: ANIMATION_DURATION }
                }
                viewport={{ once: true }}
                whileInView={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                }
              >
                <h2
                  className="mb-4 font-semibold text-sm uppercase tracking-wide text-neutral-950"
                  style={{ fontFamily: '"Jost", sans-serif' }}
                >
                  Product
                </h2>
                <ul className="space-y-3">
                  {links.product.map((link) => (
                    <li key={link.name}>
                      <a className={LINK_CLASS} href={link.url}>
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : null}

            {links.company ? (
              <motion.div
                animate={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                }
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { delay: DELAY_COMPANY, duration: ANIMATION_DURATION }
                }
                viewport={{ once: true }}
                whileInView={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                }
              >
                <h2
                  className="mb-4 font-semibold text-sm uppercase tracking-wide text-neutral-950"
                  style={{ fontFamily: '"Jost", sans-serif' }}
                >
                  Company
                </h2>
                <ul className="space-y-3">
                  {links.company.map((link) => (
                    <li key={link.name}>
                      <a className={LINK_CLASS} href={link.url}>
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : null}

            {/* Logout Button */}
            {!isLoading && isAuthenticated && (
              <div className="flex items-start justify-end sm:col-span-2">
                <InteractiveHoverButton text="Logout" onClick={logout} />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

export default FooterSimple;
