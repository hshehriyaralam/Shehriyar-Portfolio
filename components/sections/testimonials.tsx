"use client";
import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import type {
  TestimonialCardProps,
  TestimonialDragEndHandler,
} from "@/types/section";
import { testimonialsData, testimonialsSection } from "@/components/data/data";

const TestimonialCard = ({ item }: TestimonialCardProps) => (
  <div className="w-full h-[400px] sm:h-[420px] bg-white border border-neutral-200 rounded-[24px] p-7 sm:p-9 flex flex-col justify-between shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
    <div>
      <div className="flex items-center gap-1.5 text-[#F5B301] text-lg sm:text-xl">
        {[...Array(5)].map((_, i) => (
          <span key={i}>★</span>
        ))}
      </div>

      <p className="font-primary text-black/85 text-[17px] sm:text-[19px] leading-relaxed mt-5">
        {item.quote}
      </p>
    </div>

    <div className="flex items-center gap-4 mt-6">
      <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden shrink-0 bg-neutral-200">
        <Image
          src={item.avatar}
          alt={item.name}
          fill
          unoptimized
          className="object-cover"
        />
      </div>
      <div>
        <h4 className="font-primary font-medium text-black text-lg sm:text-xl leading-snug">
          {item.name}
        </h4>
        <p className="font-primary text-neutral-500 text-sm sm:text-[15px] mt-0.5">
          {item.role}
        </p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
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

  const slideVariants: Variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -60 : 60,
      opacity: 0,
      transition: {
        duration: 0.25,
        ease: "easeIn",
      },
    }),
  };

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
  };

  const handleDragEnd: TestimonialDragEndHandler = (_, info) => {
    if (info.offset.x < -50 && activeIndex < testimonialsData.length - 1) {
      setActiveIndex((prev) => prev + 1);
    } else if (info.offset.x > 50 && activeIndex > 0) {
      setActiveIndex((prev) => prev - 1);
    }
  };

  const marqueeItems = [...testimonialsData, ...testimonialsData];

  return (
    <section className="w-full max-w-full bg-white py-16 sm:py-20 lg:py-28 overflow-hidden">
      <div className="max-w-[92%] xl:max-w-[88%] mx-auto px-2 sm:px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0}
          variants={fadeUp}
          className="flex flex-col items-center text-center"
        >
          <span className="bg-[#F1F2F4] text-neutral-700 font-primary text-sm sm:text-base font-medium px-5 py-1.5 rounded-full">
            {testimonialsSection.label}
          </span>

          <h2 className="font-primary text-black font-semibold text-4xl sm:text-5xl lg:text-[60px] leading-tight tracking-tight mt-4">
            {testimonialsSection.heading}
          </h2>
        </motion.div>
      </div>

      <div className="hidden lg:block mt-14 relative overflow-hidden w-full px-2">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 32,
          }}
          className="flex gap-6 xl:gap-8 w-max items-stretch"
        >
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="w-[310px] xl:w-[370px] 2xl:w-[410px] shrink-0"
            >
              <TestimonialCard item={item} />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="lg:hidden mt-10 sm:mt-12 flex flex-col items-center px-2 sm:px-4">
        <div className="w-full max-w-[90%] sm:max-w-[460px] relative overflow-hidden">
          <AnimatePresence mode="wait" custom={activeIndex}>
            <motion.div
              key={activeIndex}
              custom={activeIndex}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={handleDragEnd}
              className="w-full cursor-grab active:cursor-grabbing"
            >
              <TestimonialCard item={testimonialsData[activeIndex]} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-2.5 mt-6">
          {testimonialsData.map((_, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={index}
                type="button"
                onClick={() => handleDotClick(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "w-2.5 h-2.5 bg-neutral-800"
                    : "w-2 h-2 bg-neutral-300 hover:bg-neutral-400"
                }`}
              />
            );
          })}
        </div>
      </div>

    </section>
  );
};

export default Testimonials;