"use client";
import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  type Variants,
} from "framer-motion";
import SlideButton from "../common/slideButton";
import shortCicle from "@/public/images/ellipse-17.png";
import Link from "next/link";
import { careerData, careerSection, socialLinks } from "@/components/data/data";
import type { ImageSource } from "@/types/section";

const getImgSrc = (img: ImageSource) =>
  typeof img === "string" ? img : img.src;

const Career = () => {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const timelineRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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
    <section id="career" className="relative w-full max-w-full bg-[#F1F2F4] py-16 sm:py-20 lg:py-28 px-4 sm:px-6 md:px-12 overflow-hidden">
      <div className="max-w-[95%] xl:max-w-[88%] mx-auto">
        
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0}
          variants={fadeUp}
          className="flex flex-col items-center text-center"
        >
          <span className="bg-white text-neutral-700 font-primary text-sm sm:text-base font-medium px-5 py-1.5 rounded-full shadow-sm">
            {careerSection.label}
          </span>
          <h2 className="font-primary text-black/80 font-semibold text-4xl sm:text-5xl lg:text-[60px] leading-tight tracking-tight mt-4">
            {careerSection.heading}
          </h2>
          <p className="font-primary text-base lg:text-xl text-neutral-700 mt-4 max-w-[420px] leading-relaxed">
            {careerSection.description}
          </p>
        </motion.div>

        <div ref={timelineRef} className="relative mt-14 sm:mt-16 lg:mt-24">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[1.5px] bg-neutral-300" />
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="hidden lg:block origin-top absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-neutral-800"
          />

          <div className="flex flex-col gap-7 lg:gap-14 relative z-10">
            {careerData.map((item, index) => {
              const isLeft = index % 2 === 0;
              const experienceLetterImage = item.experienceLetterImage;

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
                    className={`w-full lg:w-[calc(50%-2.75rem)] bg-white rounded-[22px] px-5 py-6 sm:px-7 sm:py-6 shadow-sm hover:shadow-md transition-shadow duration-300 ${
                      isLeft ? "lg:mr-auto" : "lg:ml-auto"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-5 sm:gap-4 text-center sm:text-left">
                      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                        <div className="relative w-[68px] h-[68px] sm:w-[76px] sm:h-[76px] flex items-center justify-center shrink-0 sm:mt-1">
                          <motion.div
                            whileInView={
                              shouldReduceMotion ? undefined : { rotate: 360 }
                            }
                            viewport={{ amount: 0.15 }}
                            transition={
                              shouldReduceMotion
                                ? undefined
                                : {
                                    repeat: Infinity,
                                    ease: "linear",
                                    duration: 10,
                                  }
                            }
                            className="absolute inset-0 w-full h-full pointer-events-none select-none flex items-center justify-center"
                          >
                            <Image
                              src={shortCicle.src}
                              alt="ring"
                              width={90}
                              height={90}
                              className="w-full h-full object-contain"
                            />
                          </motion.div>

                          <div className="relative z-10 w-[72%] h-[72%] rounded-full bg-[#d9dbe0] flex items-center justify-center overflow-hidden">
                            <Image
                              src={getImgSrc(item.logo)}
                              alt={item.company}
                              fill
                              className="object-cover"
                            />
                          </div>
                        </div>

                        <div className="min-w-0 flex flex-col items-center sm:items-start">
                          <h3 className="font-primary font-medium text-black text-base sm:text-lg lg:text-[20px] leading-snug">
                            {item.role}
                          </h3>
                          <p className="font-primary text-neutral-500 text-xs sm:text-sm mt-0.5">
                            {item.company}
                          </p>

                          <div className="mt-1.5 flex items-center justify-center sm:justify-start gap-1.5 font-primary font-medium text-black text-xs sm:text-sm lg:text-base whitespace-nowrap">
                            <span>{item.startYear}</span>
                            <span className="text-neutral-400">→</span>
                            <span>{item.endYear}</span>
                          </div>
                        </div>
                      </div>

                      {experienceLetterImage && (
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedImage(getImgSrc(experienceLetterImage))
                          }
                          className="group/doc flex flex-col items-center sm:items-end gap-1.5 cursor-pointer shrink-0 sm:pt-1"
                        >
                          <div className="relative w-28 h-20 sm:w-32 sm:h-[88px] rounded-lg overflow-hidden border border-neutral-200 bg-neutral-100 shadow-sm transition-transform duration-200 group-hover/doc:scale-105 group-hover/doc:shadow-md">
                            <Image
                              src={getImgSrc(experienceLetterImage)}
                              alt={item.experienceLetterLabel || "Experience Letter"}
                              fill
                              className="object-cover"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover/doc:bg-black/15 transition-colors flex items-center justify-center">
                              <span className="opacity-0 group-hover/doc:opacity-100 text-white text-[11px] font-primary bg-black/60 px-2 py-0.5 rounded-full transition-opacity">
                                View
                              </span>
                            </div>
                          </div>
                          <span className="font-primary text-xs text-neutral-600 group-hover/doc:text-black font-medium">
                            {item.experienceLetterLabel || "Experience Letter"}
                          </span>
                        </button>
                      )}

                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          custom={careerData.length + 1}
          variants={fadeUp}
          className="mt-12 sm:mt-16 flex justify-center"
        >
          <Link
            target="_blank"
            href={socialLinks[0].url}
          >
            <SlideButton
              text={careerSection.fullCareerLabel}
              bgColor="#000000"
              textColor="#FFFFFF"
              arrowBg="#FFFFFF"
              arrowColor="#000000"
            />
          </Link>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[92vw] max-h-[88vh] bg-white rounded-xl overflow-hidden shadow-2xl cursor-default"
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center text-xl leading-none cursor-pointer transition-colors"
                aria-label="Close modal"
              >
                ×
              </button>

              <Image
                src={selectedImage}
                alt="Preview"
                className="block max-w-[92vw] max-h-[88vh] w-auto h-auto object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Career;