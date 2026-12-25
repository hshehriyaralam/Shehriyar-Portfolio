"use client";
import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import type { Transition } from "framer-motion";
import type { RollingTextProps } from "@/types/section";
import { navigationData } from "@/components/data/data";

const fastTransition: Transition = {
  duration: 0.3,
  ease: [0.22, 1, 0.36, 1],
};

const textVariants = {
  rest: { y: 0, opacity: 1 },
  hover: { y: "-110%", opacity: 0 },
};

const staticTextVariants = {
  rest: { y: 0, opacity: 1 },
  hover: { y: 0, opacity: 1 },
};

const cloneVariants = {
  rest: { y: "110%", opacity: 0 },
  hover: { y: 0, opacity: 1 },
};

const RollingText = ({ text, shouldReduceMotion }: RollingTextProps) => (
  <span className="relative inline-block overflow-hidden leading-tight py-[2px]">
    <motion.span
      className="block"
      variants={shouldReduceMotion ? staticTextVariants : textVariants}
      transition={shouldReduceMotion ? { duration: 0 } : fastTransition}
    >
      {text}
    </motion.span>
    <motion.span
      className="absolute inset-0 block"
      variants={shouldReduceMotion ? staticTextVariants : cloneVariants}
      transition={shouldReduceMotion ? { duration: 0 } : fastTransition}
    >
      {text}
    </motion.span>
  </span>
);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <nav className="mobile-navbar-enter fixed inset-x-0 top-0 z-50 w-full bg-white/95 px-4 py-2 shadow-sm backdrop-blur-sm md:static md:z-auto md:bg-transparent md:shadow-none md:backdrop-blur-none lg:py-6 lg:px-6">
      <div className="max-w-[95%] mx-auto flex items-center  justify-between ">
        <motion.div
          initial="rest"
          animate="rest"
          whileHover="hover"
          className="cursor-pointer lg:text-[28px] text-2xl text-black font-medium font-primary"
        >
          <h2 className="m-0">
            <RollingText
              text={navigationData.name}
              shouldReduceMotion={shouldReduceMotion}
            />
          </h2>
        </motion.div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col items-center justify-center gap-1.5 cursor-pointer z-50 rounded-full p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/60"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          <span
            className={`block w-8 h-[2.5px] bg-black transition-transform duration-300 ${
              isOpen ? "rotate-15 translate-y-[4px]" : ""
            }`}
          />
          <span
            className={`block w-8 h-[2.5px] bg-black transition-transform duration-300 ${
              isOpen ? "-rotate-15 -translate-y-[4px]" : ""
            }`}
          />
        </button>

        <div className="hidden md:flex items-center gap-4 lg:gap-12">
          <ul className="flex items-center gap-3 lg:gap-6">
            {navigationData.links.map((link) => (
              <motion.li
                key={link.href}
                initial="rest"
                animate="rest"
                whileHover="hover"
                className="group flex items-center gap-1.5 text-sm lg:text-xl font-medium font-primary cursor-pointer"
              >
                <a href={link.href} aria-label={`Go to ${link.label} section`}>
                  <RollingText
                    text={link.label}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                </a>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="11.036"
                  height="8.146"
                  fill="none"
                  overflow="visible"
                >
                  <path
                    d="M 10.036 4.073 L 0 4.073 M 5.93 0 L 10.036 4.073 L 5.93 8.146"
                    fill="transparent"
                    stroke="rgb(0, 0, 0)"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    transform="rotate(90 5.018 4.073)"
                  />
                </svg>
              </motion.li>
            ))}
          </ul>

          <motion.div
            initial="rest"
            animate="rest"
            whileHover="hover"
            className="group flex items-center gap-1.5 text-sm lg:text-xl font-medium font-primary cursor-pointer"
          >
            <a href={navigationData.contactHref}>
              <RollingText
                text={navigationData.contactLabel}
                shouldReduceMotion={shouldReduceMotion}
              />
            </a>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="11.036"
              height="8.146"
              fill="none"
              overflow="visible"
            >
              <path
                d="M 10.036 4.073 L 0 4.073 M 5.93 0 L 10.036 4.073 L 5.93 8.146"
                fill="transparent"
                stroke="rgb(59, 59, 59)"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="rotate(90 5.018 4.073)"
              />
            </svg>
          </motion.div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={shouldReduceMotion ? false : { y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { y: -10, opacity: 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.22, ease: "easeOut" }
            }
            className="md:hidden mt-3 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl"
          >
            <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Quick links
            </p>
            <ul className="space-y-1">
              {navigationData.links.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial="rest"
                  animate="rest"
                  whileHover="hover"
                  onClick={() => setIsOpen(false)}
                >
                  <a
                    href={link.href}
                    className="flex min-h-12 items-center justify-between rounded-xl px-3 py-3 font-primary text-base font-medium text-neutral-800 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/60"
                  >
                    <RollingText
                      text={link.label}
                      shouldReduceMotion={shouldReduceMotion}
                    />
                    <span
                      aria-hidden="true"
                      className="text-xs font-medium tracking-widest text-neutral-400"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-2 border-t border-neutral-100 px-1 pt-2">
              <motion.div
                initial="rest"
                animate="rest"
                whileHover="hover"
                onClick={() => setIsOpen(false)}
              >
                <a
                  href={navigationData.contactHref}
                  className="flex min-h-12 items-center justify-between rounded-xl bg-neutral-900 px-4 py-3 font-primary text-base font-medium text-white transition-colors hover:bg-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
                >
                  <RollingText
                    text={navigationData.contactLabel}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                  <span aria-hidden="true" className="text-lg leading-none">
                    ↗
                  </span>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
