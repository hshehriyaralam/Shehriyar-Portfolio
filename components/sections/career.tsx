"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, type Variants } from "framer-motion";
import SlideButton from "../common/slideButton";
import shortCicle from "@/public/images/ellipse-17.png";

type CareerItem = {
  id: number;
  role: string;
  company: string;
  startYear: string;
  endYear: string;
  logo: React.ReactNode;
};

const careerData: CareerItem[] = [
  {
    id: 1,
    role: "Co-Founder, CEO",
    company: "Beeza",
    startYear: "2025",
    endYear: "Now",
    logo: (
      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#E60023] flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="currentColor">
          <path d="M12 2l2.4 5.6L20 6l-2.8 5.2L22 14l-6 1.2L14 21l-4-4-4 4 1.8-5.8L2 14l4.8-2.8L4 6l5.6 1.6L12 2z" />
        </svg>
      </div>
    ),
  },
  {
    id: 2,
    role: "Founder, CEO",
    company: "Close AI",
    startYear: "2024",
    endYear: "2025",
    logo: (
      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-[2.5px] border-neutral-800 flex items-center justify-center bg-neutral-100">
        <div className="w-4 h-2 border-2 border-neutral-800 rounded-full border-t-transparent rotate-45" />
      </div>
    ),
  },
  {
    id: 3,
    role: "Founder",
    company: "Arrana",
    startYear: "2020",
    endYear: "2024",
    logo: (
      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#1D4ED8] flex items-center justify-center text-[7px] font-bold text-white">
        LOGO
      </div>
    ),
  },
  {
    id: 4,
    role: "Co-Founder",
    company: "Terracota",
    startYear: "2019",
    endYear: "2020",
    logo: (
      <div className="relative w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center">
        <span className="absolute w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#38BDF8] -translate-x-1.5" />
        <span className="absolute w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#F97316] translate-x-1.5 mix-blend-multiply" />
      </div>
    ),
  },
];

const Career = () => {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 35 },
    visible: (i: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        delay: i * 0.1,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    }),
  };

  return (
    <section className="relative w-full max-w-full bg-[#F1F2F4] py-16 sm:py-20 lg:py-28 px-4 sm:px-6 md:px-12 overflow-hidden">
      <div className="max-w-[95%] xl:max-w-[88%] mx-auto">
        
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0}
          variants={fadeUp}
          className="flex flex-col items-center text-center"
        >
          <span className="bg-white text-neutral-700 font-primary text-sm sm:text-base font-medium px-5 py-1.5 rounded-full shadow-sm">
            Career
          </span>
          <h2 className="font-primary text-black/80 font-semibold text-4xl sm:text-5xl lg:text-[60px] leading-tight tracking-tight mt-4">
            My Way
          </h2>
          <p className="font-primary text-base lg:text-xl text-neutral-700 mt-4 max-w-[420px] leading-relaxed">
            The journey to becoming who I am today wasn’t easy, and I look back
            on every step with love. Below are my key roles.
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative mt-14 sm:mt-16 lg:mt-24">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[1.5px] bg-neutral-300" />
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="hidden lg:block origin-top absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-neutral-800"
          />

          <div className="flex flex-col gap-7 lg:gap-16 relative z-10">
            {careerData.map((item, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div key={item.id} className="relative flex justify-center lg:block">
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.35, delay: 0.15 }}
                    className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-neutral-700 z-20"
                  />

                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                    custom={index + 1}
                    variants={fadeUp}
                    className={`w-full lg:w-[calc(50%-3rem)] bg-white rounded-[24px] px-6 py-7 sm:px-8 sm:py-8 lg:px-9 lg:py-8 shadow-sm hover:shadow-md transition-shadow duration-300 ${
                      isLeft ? "lg:mr-auto" : "lg:ml-auto"
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-5 lg:gap-4 text-center lg:text-left">
                      
                      {/* Logo + Text */}
                      <div className="flex flex-col lg:flex-row items-center gap-4 sm:gap-5">
                        
                        {/* Ring + Static Logo */}
                        <div className="relative w-[80px] h-[80px] sm:w-[92px] sm:h-[92px] flex items-center justify-center shrink-0">
                          
                          {/* Sirf ring rotate hogi | Speed Control: duration kam = fast, zyada = slow */}
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                              repeat: Infinity,
                              ease: "linear",
                              duration: 20,
                            }}
                            className="absolute inset-0 w-full h-full pointer-events-none select-none flex items-center justify-center"
                          >
                            <Image
                              src={shortCicle.src}
                              alt="ring"
                              width={100}
                              height={100}
                              className="w-full h-full object-contain"
                            />
                          </motion.div>

                          {/* Static Logo Circle */}
                          <div className="relative z-10 w-[72%] h-[72%] rounded-full bg-[#d9dbe0] flex items-center justify-center overflow-hidden">
                            {item.logo}
                          </div>
                        </div>

                        <div>
                          <h3 className="font-primary font-medium text-black text-xl sm:text-[24px] lg:text-[26px] leading-snug">
                            {item.role}
                          </h3>
                          <p className="font-primary text-neutral-500 text-sm sm:text-base mt-1">
                            {item.company}
                          </p>
                        </div>
                      </div>

                      {/* Years */}
                      <div className="font-primary font-medium text-black text-base sm:text-lg lg:text-[21px] whitespace-nowrap">
                        {item.startYear}{" "}
                        <span className="inline-block mx-1 text-neutral-500">→</span>{" "}
                        {item.endYear}
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          custom={careerData.length + 1}
          variants={fadeUp}
          className="mt-12 sm:mt-16 flex justify-center"
        >
          <SlideButton
            text="View Full Career"
            bgColor="#000000"
            textColor="#FFFFFF"
            arrowBg="#FFFFFF"
            arrowColor="#000000"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Career;