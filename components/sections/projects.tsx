import React from "react";
import DottedBackground from "../common/dottedBackground";
import Headings from "../common/headings";

const Projects = () => {
  return (
    <DottedBackground
      invert
      className="bg-black w-full max-w-full h-[600px]"
    >
      <div className="flex items-center justify-center">
         <div className="flex flex-col items-center justify-center">
            <span className="bg-neutral-500/90  text-[#101010]  font-primary text-lg 
             font-medium  px-4.5 py-1.5 rounded-full shadow-sm ">
              Projects
            </span>
            <h2 className="font-primary text-white font-medium lg:text-6xl   text-4xl  leading tracking-tight mt-3">
                What I’m Proud of
              
            </h2>
            <p className="font-primary lg:text-xl text-center  text-lg  text-neutral-500  mt-4
             max-w-[480px]">
                These are projects I’ve created, actively contributed to, or supported as an investor and partner.
            </p>
          </div>
      </div>
    </DottedBackground>
  );
};

export default Projects;