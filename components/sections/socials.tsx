"use client";
import React from "react";
import { motion, type Variants } from "framer-motion";
import { socialIcons, socialLinks, socialSection } from "@/components/data/data";

const SocialNetworks = () => {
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
  return (
    <section id="socials" className="w-full max-w-full bg-white py-16  lg:py-28 lg:px-8  overflow-hidden">
      <div className="max-w-[100%] mx-auto grid grid-cols-1 lg:grid-cols-2   gap-10 lg:gap-16 items-start">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0}
          variants={fadeUp}
          className="flex flex-col   items-center lg:items-start text-center lg:text-left"
        >
          <span className="bg-[#F1F2F4] text-neutral-700 font-primary text-base sm:text-lg font-medium px-5 py-1.5 rounded-full shadow-sm">
            {socialSection.label}
          </span>

          <h2 className="font-primary text-black font-medium text-4xl  lg:text-[50px] leading-tight tracking-tight mt-4">
            {socialSection.heading}
          </h2>
        </motion.div>

        <div className="w-full flex flex-col  lg:px-10  px-6">
          {socialLinks
            .filter((item) => item.showInNetworks)
            .map((item, index) => (
            <motion.a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              custom={index + 1}
              variants={fadeUp}
              className="group flex items-center justify-between gap-4 py-5 sm:py-7 border-b border-neutral-200 cursor-pointer transition-colors duration-300 hover:border-black/40"
            >
              <div className="flex items-center gap-4 sm:gap-6">
                <span
                  style={{ backgroundColor: item.bgColor }}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white shrink-0 transition-transform duration-300 group-hover:scale-105"
                >
                  <svg
                    viewBox={socialIcons[item.icon].viewBox}
                    fill="currentColor"
                    className={socialIcons[item.icon].sectionClass}
                  >
                    <path d={socialIcons[item.icon].path} />
                  </svg>
                </span>

                <span className="font-primary font-medium text-black hover:text-black/80
                text-xl  lg:text-[30px] leading-none">
                  {item.name}
                </span>
              </div>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="w-7 h-7  text-black shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1.5"
              >
                <path
                  d="M5 12H19M19 12L13 6M19 12L13 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.a>
            ))}
        </div>
      </div>
    </section>
  );
};

export default SocialNetworks;