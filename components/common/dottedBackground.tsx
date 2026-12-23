import React from "react";
import type { DottedBackgroundProps } from "@/types/section";

const DottedBackground = ({
  children,
  className = "",
  style = {},
  invert = false,
}: DottedBackgroundProps) => {
  // Normal (Light) Mode
  if (!invert) {
    return (
      <div
        style={{
          backgroundImage: "url('/dotBg.png')",
          backgroundRepeat: "repeat",
          backgroundPosition: "center top",
          backgroundSize: "60px auto",
          opacity: 1, 
          ...style,
        }}
        className={className}
      >
        {children}
      </div>
    );
  }

  // Dark / Inverted Mode 
  return (
    <div
      className={`relative overflow-clip ${className}`}
      style={style}
    >
      {/* Inverted Background Layer */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "url('/dotBg.png')",
          backgroundRepeat: "repeat",
          backgroundPosition: "center top",
          backgroundSize: "60px auto",
          filter: "invert(1)", 
          opacity: 1,       
        }}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default DottedBackground;