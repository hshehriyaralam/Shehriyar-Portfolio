"use client";
import React from "react";
import { motion, type Variants } from "framer-motion";

type SocialLink = {
  id: number;
  name: string;
  url: string;
  bgColor: string;
  icon: React.ReactNode;
};

const socialLinks: SocialLink[] = [
  {
    id: 1,
    name: "Linkedin",
    url: "https://www.linkedin.com/in/shehriyar-alam-4178642bb",
    bgColor: "#0A66C2",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6 "
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    id: 2,
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61569177115589",
    bgColor: "#1877F2",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5 sm:w-6 sm:h-6"
      >
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    id: 3,
    name: "X/Twitter",
    url: "https://x.com/shehriyar__alam",
    bgColor: "#000000",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4 sm:w-5 sm:h-5"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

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
    <section className="w-full max-w-full bg-white py-16  lg:py-28 lg:px-8  overflow-hidden">
      <div className="max-w-[100%] mx-auto grid grid-cols-1 lg:grid-cols-2   gap-10 lg:gap-16 items-start">
        
        {/* ================= LEFT SIDE: Header ================= */}
        <motion.div
          initial="hidden"
          
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0}
          variants={fadeUp}
          className="flex flex-col   items-center lg:items-start text-center lg:text-left"
        >
          <span className="bg-[#F1F2F4] text-neutral-700 font-primary text-base sm:text-lg font-medium px-5 py-1.5 rounded-full shadow-sm">
            Social Networks
          </span>

          <h2 className="font-primary text-black font-medium text-4xl  lg:text-[50px] leading-tight tracking-tight mt-4">
            Where to Find Me
          </h2>
        </motion.div>

        {/* ================= RIGHT SIDE: Links List ================= */}
        <div className="w-full flex flex-col  lg:px-10  px-6">
          {socialLinks.map((item, index) => (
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
              {/* Icon + Name */}
              <div className="flex items-center gap-4 sm:gap-6">
                {/* Circular Icon Badge */}
                <span
                  style={{ backgroundColor: item.bgColor }}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white shrink-0 transition-transform duration-300 group-hover:scale-105"
                >
                  {item.icon}
                </span>

                {/* Platform Name */}
                <span className="font-primary font-medium text-black hover:text-black/80
                text-xl  lg:text-[30px] leading-none">
                  {item.name}
                </span>
              </div>

              {/* Right Arrow */}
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