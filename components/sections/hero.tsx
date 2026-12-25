"use client";
import React from "react";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import DottedBackground from "../common/dottedBackground";
import Navbar from "../layout/navbar";
import SlideButton from "../common/slideButton";
import circleOne from "@/public/images/ellipse-bigger.png";
import circlTwo from "@/public/images/ellipse-biggest.png";
import profileImage from "@/public/image/shehriyar_profile.jpg";
import { heroData } from "@/components/data/data";

const fadeInOut: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const Hero = () => {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <DottedBackground className="w-full max-w-full min-h-[800px] bg-white overflow-hidden">
      <Navbar />
      <div className="max-w-[100%] xl:max-w-[90%] mx-auto pt-20 md:pt-8 pb-16 flex flex-col lg:flex-row items-center justify-between gap-12">
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "visible"}
          viewport={{ once: true }}
          variants={fadeInOut}
          className="order-2 lg:order-1 w-full lg:w-[50%] flex flex-col items-center lg:items-start lg:justify-center"
        >
          <div className="w-full">
            <div className="font-primary text-black font-semibold text-5xl lg:text-[78px] 
            leading-[1.05] tracking-tight text-center lg:text-left ">
              {heroData.nameLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <p className="font-primary text-[22px] text-neutral-700 leading-relaxed mt-6 max-w-[540px] mx-auto lg:mx-0 text-center lg:text-left">
              {heroData.description}
            </p>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6">
            <SlideButton
              href="#contact"
              text={heroData.hireLabel}
              bgColor="#000000"
              textColor="#FFFFFF"
              arrowBg="#FFFFFF"
              arrowColor="#000000"
            />
            <SlideButton
              href={heroData.resumeHref}
              download
              text={heroData.resumeLabel}
              bgColor="#F1F2F4"
              textColor="#111111"
              arrowBg="#FFFFFF"
              arrowColor="#111111"
            />
          </div>
        </motion.div>
        <div className="order-1 lg:order-2 w-full lg:w-[50%] relative flex items-center justify-center min-h-[440px] sm:min-h-[560px]">
          
          <motion.div
            whileInView={shouldReduceMotion ? undefined : { rotate: 360 }}
            viewport={{ amount: 0.1 }}
            transition={
              shouldReduceMotion
                ? undefined
                : { repeat: Infinity, ease: "linear", duration: 40 }
            }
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
            whileInView={shouldReduceMotion ? undefined : { rotate: -360 }}
            viewport={{ amount: 0.1 }}
            transition={
              shouldReduceMotion
                ? undefined
                : { repeat: Infinity, ease: "linear", duration: 40 }
            }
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
          <motion.div
            initial={
              shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }
            }
            whileInView={
              shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }
            }
            viewport={{ once: true }}
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
            }
            className="relative z-10 w-[290px] h-[290px] sm:w-[410px] sm:h-[410px] rounded-full overflow-hidden bg-neutral-800 shadow-lg"
          >
            <Image
              src={profileImage}
              alt={heroData.name}
              fill
              priority
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { rotate: 15, opacity: 0, scale: 0.96 }
            }
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: 1.5,
                    delay: 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            className="absolute inset-0 z-20 pointer-events-none select-none"
          >
            {heroData.skills.map((skill) => (
              <span
                key={skill.label}
                className={`absolute font-primary text-sm sm:text-base font-medium px-5 py-2 rounded-full shadow-sm ${skill.className}`}
              >
                {skill.label}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </DottedBackground>
  );
};

export default React.memo(Hero);