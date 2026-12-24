"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

const cloneVariants = {
  rest: { y: "110%", opacity: 0 },
  hover: { y: 0, opacity: 1 },
};

const RollingText = ({ text }: RollingTextProps) => (
  <span className="relative inline-block overflow-hidden leading-tight py-[2px]">
    <motion.span
      className="block"
      variants={textVariants}
      transition={fastTransition}
    >
      {text}
    </motion.span>
    <motion.span
      className="absolute inset-0 block"
      variants={cloneVariants}
      transition={fastTransition}
    >
      {text}
    </motion.span>
  </span>
);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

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
            <RollingText text={navigationData.name} />
          </h2>
        </motion.div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col items-center justify-center gap-1.5 cursor-pointer z-50"
          aria-label="Toggle Menu"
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
                  <RollingText text={link.label} />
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
              <RollingText text={navigationData.contactLabel} />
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

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="md:hidden mt-4 flex flex-col items-center justify-center  bg-white relative z-40"
          >
            {[
              ...navigationData.links,
              {
                label: navigationData.contactLabel,
                href: navigationData.contactHref,
              },
            ].map((link) => (
              <motion.div
                key={link.href}
                initial="rest"
                animate="rest"
                whileHover="hover"
                whileTap="hover"
                onClick={() => setIsOpen(false)}
                className="group text-[20px] font-medium font-primary text-black cursor-pointer text-center"
              >
                <a href={link.href}>
                  <RollingText text={link.label} />
                </a>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
