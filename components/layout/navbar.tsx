"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Transition } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = ["About", "Projects", "Career", "Blog"];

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

  const RollingText = ({ text }: { text: string }) => (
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

  return (
    <nav className="w-full bg-transparent px-4 lg:py-6  py-2  lg:px-6">
      <div className="max-w-[95%] mx-auto flex items-center  justify-between ">
        {/* Name (Left Side) */}
        <motion.div
          initial="rest"
          animate="rest"
          whileHover="hover"
          className="cursor-pointer lg:text-[28px] text-2xl text-black font-medium font-primary"
        >
          <h2 className="m-0">
            <RollingText text="Shehriyar" />
          </h2>
        </motion.div>

        {/* 2-Line Hamburger (Mobile Only) */}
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

        {/* Desktop Links + Separate Contact Div */}
        <div className="hidden md:flex items-center gap-20  mx-15">
          <ul className="flex items-center gap-6 md:gap-8  ">
            {navLinks.map((link) => (
              <motion.li
                key={link}
                initial="rest"
                animate="rest"
                whileHover="hover"
                className="group flex items-center gap-2   text-xl font-medium font-primary cursor-pointer"
              >
                <RollingText text={link} />

                {/* Down Arrow SVG */}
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

          {/* Separate Contact Div */}
          <motion.div
            initial="rest"
            animate="rest"
            whileHover="hover"
            className="group flex items-center gap-2  text-xl font-medium font-primary cursor-pointer"
          >
            <RollingText text="Contacts" />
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
            {[...navLinks, "Contacts"].map((link) => (
              <motion.div
                key={link}
                initial="rest"
                animate="rest"
                whileHover="hover"
                whileTap="hover"
                onClick={() => setIsOpen(false)}
                className="group text-[20px] font-medium font-primary text-black cursor-pointer text-center"
              >
                <RollingText text={link} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
