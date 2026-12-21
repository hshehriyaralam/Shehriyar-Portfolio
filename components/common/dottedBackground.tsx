import React from "react";


const DottedBackground = ({ children, className = "", style = {} }:any) => {
  return (
    <div
      style={{
        backgroundImage: "url('/dotBg.png')",
        backgroundRepeat: "repeat",
        backgroundPosition: "center top",
        backgroundSize: "60px auto",
        ...style,
      }}
      className={className}
    >
      {children}
    </div>
  );
};

export default DottedBackground;