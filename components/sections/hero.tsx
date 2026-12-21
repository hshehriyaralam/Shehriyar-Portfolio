import React from "react";
import DottedBackground from "../common/dottedBackground";
import Navbar from "../layout/navbar";
import Button from "../common/slideButton";
import SlideButton from "../common/slideButton";

const Hero = () => {
  return (
    <DottedBackground className="w-full max-w-full h-[800px] bg-white overflow-hidden ">
     <Navbar />

     {/* main div */}
     <div className=" max-w-[95%]  p-3 border border-black mx-auto flex  items-center justify-center gap-4">
      {/* left side  */}
      <div className="w-[50%] border h-[500px]">
        <div>
      <h1  className="font-primary text-black font-semibold text-7xl">Shehriyar Alam</h1>
      <p  className="font-primary text-[22px] text-gray-800">I build businesses and help entrepreneurs grow theirs through strong strategy, practical insights, and real-world experience.</p>
        </div>

      {/* for buttons */}
      <div>
        <SlideButton
        text="Let's connect"
        bgColor="#000000"
        textColor="#FFFFFF"
        arrowBg="#FFFFFF"
        arrowColor="#000000"
      />
      </div>

      {/* Trusted Business Testimonials  */}
      <div>

      </div>

      </div>

      {/* right side */}
      <div className="w-[50%] border h-[500px] ">

      </div>
     </div>
    </DottedBackground>
  );
};

export default Hero;