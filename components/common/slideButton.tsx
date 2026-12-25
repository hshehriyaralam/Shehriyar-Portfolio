"use client"
import React, { useState } from "react";
import { motion, type Transition, type Variants } from "framer-motion";
import { Button } from "../ui/button";
import type { SlideButtonProps } from "@/types/section";

const ArrowSvg = ({ color }: { color: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="17.556"
    height="14.728"
    fill="none"
    overflow="visible"
  >
    <path
      d="M 15.556 6.364 L 0 6.364 M 9.192 0 L 15.556 6.364 L 9.192 12.728"
      fill="transparent"
      strokeWidth="2"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SlideButton = ({
  text,
  bgColor,
  textColor,
  arrowColor,
  arrowBg,
  type = "button",
  href,
  download,
}: SlideButtonProps) => {
  const [hovered, setHovered] = useState(false);

  // Fast timer-like snappy transition
  const fastTransition: Transition = {
    duration: 0.50,
    ease: [0.22, 1, 0.36, 1],
  };

  // Original arrow exits to right
  const arrowVariants: Variants = {
    rest: { x: 0, opacity: 1 },
    hover: { x: "120%", opacity: 0 },
  };

  // Duplicate arrow enters from left
  const cloneVariants: Variants = {
    rest: { x: "-120%", opacity: 0 },
    hover: { x: 0, opacity: 1 },
  };

  const buttonClassName = `group relative w-55 h-13 rounded-full flex items-center
      justify-between px-4 cursor-pointer overflow-hidden
       bg-[var(--btn-bg)] hover:bg-[var(--btn-bg)] transition-colors duration-500 ease-in-out`;
  const buttonStyle = { "--btn-bg": bgColor } as React.CSSProperties;
  const buttonContent = (
    <>
      {/* Text (static) */}
      <div>
        <p
          style={{ color: textColor }}
          className="font-primary font-semibold text-lg whitespace-nowrap"
        >
          {text}
        </p>
      </div>

      {/* Arrow Circle (static) */}
      <div
        style={{ backgroundColor: arrowBg }}
        className="relative w-9 h-9 rounded-full flex items-center justify-center"
      >
        {/* Masked wrapper for roll-right animation */}
        <span className="relative inline-flex w-[17.556px] h-[14.728px] overflow-hidden items-center justify-center">
          
          {/* Original Arrow (rolls out right) */}
          <motion.span
            className="block"
            variants={arrowVariants}
            animate={hovered ? "hover" : "rest"}
            transition={fastTransition}
          >
            <ArrowSvg color={arrowColor} />
          </motion.span>

          {/* Duplicate Arrow (rolls in from left) */}
          <motion.span
            className="absolute inset-0 flex items-center justify-center"
            variants={cloneVariants}
            animate={hovered ? "hover" : "rest"}
            transition={fastTransition}
          >
            <ArrowSvg color={arrowColor} />
          </motion.span>

        </span>
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={buttonStyle}
        className={buttonClassName}
      >
        {buttonContent}
      </a>
    );
  }

  return (
    <Button
      type={type}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={buttonStyle}
      className={buttonClassName}
    >
      {buttonContent}
    </Button>
  );
};

export default SlideButton;