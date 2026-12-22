"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import DottedBackground from "../common/dottedBackground";
import Navbar from "../layout/navbar";
import SlideButton from "../common/slideButton";
import circleOne from "@/public/images/ellipse-bigger.png";
import circlTwo from "@/public/images/ellipse-biggest.png";
import profileImage from "@/public/images/av1.png";
import avtar from "@/public/images/testimonial-rinkzjllo-3.png";

const Hero = () => {
  const trustedAvatars = [avtar, avtar, avtar, avtar];

  return (
    <DottedBackground className="w-full max-w-full min-h-[800px] bg-white overflow-hidden">
      <Navbar />

      {/* Main Container */}
      <div className="max-w-[100%] xl:max-w-[90%] mx-auto pt-8 pb-16 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* ================= LEFT SIDE (Mobile par neeche, large screen par left) ================= */}
        <div className="order-2 lg:order-1 w-full lg:w-[50%] flex flex-col items-center lg:items-start lg:justify-center">
          <div className="w-full">
            <div className="font-primary text-black font-semibold text-5xl lg:text-[78px] 
            leading-[1.05] tracking-tight text-center lg:text-left ">
              <p>Shehriyar</p>
              <p>Alam</p>
            </div>
           

            <p className="font-primary text-[22px] text-neutral-700 leading-relaxed mt-6 max-w-[540px] mx-auto lg:mx-0 text-center lg:text-left">
              I build businesses and help entrepreneurs grow theirs through
              strong strategy, practical insights, and real-world experience.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6">
            
            <SlideButton
              text="Let's connect"
              bgColor="#000000"
              textColor="#FFFFFF"
              arrowBg="#FFFFFF"
              arrowColor="#000000"
            />

            {/* Trusted Businesses Testimonials */}
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-3">
                {trustedAvatars.map((src, index) => (
                  <Image
                    key={index}
                    src={src}
                    alt={`Trusted user ${index + 1}`}
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full border-2 border-white object-cover bg-neutral-200"
                  />
                ))}
              </div>

              {/* Stars + Text */}
              <div className="flex flex-col">
                {/* 5 Yellow Stars */}
                <div className="flex items-center gap-0.5 text-[#F5B301] text-sm">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <span className="text-xs sm:text-sm text-neutral-600 font-primary">
                  Trusted by businesses
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* ================= RIGHT SIDE (Mobile par upar, large screen par right) ================= */}
        <div className="order-1 lg:order-2 w-full lg:w-[50%] relative flex items-center justify-center min-h-[440px] sm:min-h-[560px]">
          
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
            className="absolute z-0 w-[350px] h-[350px] sm:w-[475px] sm:h-[475px] flex items-center justify-center pointer-events-none select-none"
          >
            <Image
              src={circleOne}
              alt="Inner Ellipse Ring"
              width={500}
              height={500}
              className="w-full h-full object-contain"
            />
          </motion.div>

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
            className="absolute z-0 w-[415px] h-[415px] sm:w-[555px] sm:h-[555px] flex items-center justify-center pointer-events-none select-none"
          >
            <Image
              src={circlTwo}
              alt="Outer Ellipse Ring"
              width={600}
              height={600}
              className="w-full h-full object-contain"
            />
          </motion.div>

          {/* 3. Main Circular Profile Image (Size Increased) */}
          <div className="relative z-10 w-[290px] h-[290px] sm:w-[410px] sm:h-[410px] rounded-full overflow-hidden bg-neutral-800 shadow-lg">
            <Image
              src={profileImage}
              alt="Shehriyar Alam"
              fill
              priority
              className="object-cover"
            />
          </div>

          <motion.div
            initial={{ rotate: 15, opacity: 0, scale: 0.96 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            transition={{
              duration: 1.5,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0 z-20 pointer-events-none select-none"
          >
            <span className="absolute top-[0%] right-[24%] bg-[#9FB6C6] text-white font-primary text-sm sm:text-base font-medium px-5 py-2 rounded-full shadow-sm">
              Investor
            </span>

            <span className="absolute top-[18%] left-[4%] sm:left-[8%] bg-[#F3F3F3] text-black font-primary text-sm sm:text-base font-medium px-5 py-2 rounded-full shadow-md">
              Entrepreneur
            </span>

            <span className="absolute bottom-[4%] sm:bottom-[5%] left-[20%] bg-[#DFF25E] text-black font-primary text-sm sm:text-base font-medium px-5 py-2 rounded-full shadow-sm">
              Advisor
            </span>

            <span className="absolute bottom-[18%] right-[2%] sm:right-[6%] bg-[#9B6B9E] text-white font-primary text-sm sm:text-base font-medium px-5 py-2 rounded-full shadow-sm">
              Business Partner
            </span>
          </motion.div>

        </div>

      </div>
    </DottedBackground>
  );
};

export default React.memo(Hero);