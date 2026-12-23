"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Headings from "../common/headings";
import qouteIcon from "@/public/images/qoute.png";
import ImageOne from "@/public/images/photo-personal-fx1qtlksr-3.png";
import ImageTwo from "@/public/images/photo-personal-fx1qtlksr.png";
import ImageThree from "@/public/images/photo-personal-fx1qtlksr-2.png";
import ImageFour from "@/public/images/photo-personal-fx1qtlksr-4.png";

const accordionData = [
  {
    id: 1,
    number: "1",
    title: "Frontend Development",
    badgeBg: "#D1D5DB",
    content:
      "I build responsive, modern, and user-friendly interfaces using React.js, JavaScript, and modern frontend technologies.",
  },
  {
    id: 2,
    number: "2",
    title: "Backend Development",
    badgeBg: "#9FB6C6",
    content:
      "I develop robust server-side applications, REST APIs, and backend systems to power seamless web experiences.",
  },
  {
    id: 3,
    number: "3",
    title: "Database Management",
    badgeBg: "#DFF25E",
    content:
      "I design and manage efficient databases, ensuring secure data storage, smooth operations, and reliable performance.",
  },
  {
    id: 4,
    number: "4",
    title: "Full Stack Solutions",
    badgeBg: "#9B6B9E",
    content:
      "I develop end-to-end web applications, combining frontend and backend technologies to deliver scalable digital solutions.",
  },
];

const About = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleAccordion = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full bg-[#F1F2F4] py-16 sm:py-20 lg:py-28 px-4 md:px-12 overflow-hidden">
      <div className="max-w-[100%]  mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="flex  flex-col lg:items-start items-center">
            <Headings
              batch="About Me"
              heading="Hello, I’m  Shehriyar"
              description="Discover my skills, projects, and expertise in building modern web applications."
            />
            <div className="mt-8 h-16 sm:h-20 w-40 sm:w-48 relative">
              {/* <Image
                src={signatureImg}
                alt="Signa  ture"
                fill
                className="object-contain object-left"
              /> */}
              {/* Placeholder (jab tak signature image nahi lagate) */}
              <span className="font-primary italic text-3xl text-black/80">
                Shehriyar
              </span>
            </div>
          </div>


          <div className="w-full">
            {accordionData.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="border-b border-neutral-300/80 py-5 sm:py-6 first:pt-0"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(item.id)}
                    className="w-full flex items-center justify-between gap-4 cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-4 sm:gap-5">
                      <span
                        style={{ backgroundColor: item.badgeBg }}
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-primary font-medium text-black text-base sm:text-lg shrink-0"
                      >
                        {item.number}
                      </span>
                      <span className="font-primary font-medium text-xl  lg:text-[22px] text-black leading-none">
                        {item.title}
                      </span>
                    </div>

                    <span className="relative w-5 h-5 flex items-center justify-center shrink-0">
                      <span className="absolute w-5 h-[2px] bg-black rounded-full" />
                      <motion.span
                        animate={{
                          scaleY: isOpen ? 0 : 1,
                          rotate: isOpen ? 90 : 0,
                        }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="absolute w-[2px] h-5 bg-black rounded-full"
                      />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="font-primary text-xl  text-neutral-600 leading-relaxed pt-4 max-w-[560px] text-left">
                          {item.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= BOTTOM PART: Mission Quote & Polaroids ================= */}
        <div className="mt-20 sm:mt-24 lg:mt-32 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT: Quote Mark + Mission Statement */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <Image src={qouteIcon.src} width={40} height={40} alt="comma" />

            {/* Mission Text */}
            <p
              className="font-primary text-2xl  lg:text-[36px]  
             text-black font-medium leading-[1.25] lg:mt-10 mt-6 max-w-[520px]"
            >
              My mission is to build innovative digital experiences and create impactful solutions through technology.
            </p>
          </div>

          <div
            className="relative w-full h-[260px] 
            lg:h-[380px] flex items-center justify-center"
          >
            <div className="absolute z-10 w-[120px] sm:w-[170px] lg:w-[190px] aspect-[4/5] bg-white p-2 shadow-xl -rotate-[10deg] -translate-x-[90px] sm:-translate-x-[140px] lg:-translate-x-[160px] translate-y-4">
              <Image
                src={ImageOne}
                alt="Polaroid 1"
                fill
                className="object-cover p-1"
              />
            </div>
            <div className="absolute z-30 w-[130px] sm:w-[180px] lg:w-[205px] aspect-[4/5] bg-white p-2 shadow-2xl rotate-[2deg] translate-y-0">
              <Image
                src={ImageTwo}
                alt="Polaroid 2"
                fill
                className="object-cover p-1"
              />
            </div>

            <div className="absolute z-20 w-[120px] sm:w-[165px] lg:w-[185px] aspect-[4/5] bg-white p-2 shadow-xl rotate-[8deg] translate-x-[85px] sm:translate-x-[130px] lg:translate-x-[145px] translate-y-2">
              <Image
                src={ImageThree}
                alt="Polaroid 3"
                fill
                className="object-cover p-1"
              />
            </div>
            <div className="hidden sm:block absolute z-10 w-[120px] sm:w-[160px] lg:w-[180px] aspect-[4/5] bg-white p-2 shadow-lg rotate-[14deg] translate-x-[170px] sm:translate-x-[240px] lg:translate-x-[280px] translate-y-6">
              <Image
                src={ImageFour}
                alt="Polaroid 4"
                fill
                className="object-cover p-1"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(About);
