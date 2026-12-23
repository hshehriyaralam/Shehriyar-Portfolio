"use client";
import React from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import DottedBackground from "../common/dottedBackground";
import projectImae from "@/public/images/project-image-l8a5hwcez-2.png";
import projectImaeOther from "@/public/images/project-other-fhlnnbs44.png";
import circle from "@/public/images/ellipse.png";

import projectOne from "@/public/image/IntelliBlog-circle.svg";
import projectTwo from "@/public/image/MoneyMinder-circle.svg";
import projectThree from "@/public/image/projectThree.png";


// ================= TYPES =================
type Tag = {
  label: string;
  bgColor: string;
  textColor: string;
};

type FeaturedProject = {
  id: number;
  title: string;
  category: string;
  year: string;
  image: any;
  cardBg?: string;
  tags: Tag[];
  link?: string;
};

type OtherProject = {
  id: number;
  title: string;
  image: any;
  link?: string;
};

const featuredProjects: FeaturedProject[] = [
  {
    id: 1,
    title: "IntelliBlog",
    category: "AI Blog Application",
    year: "Full-stack AI blog platform with admin panel, AI-assisted writing, auto-summaries, AI image generation, and multi-language chat.",
    image: projectOne,
    cardBg: "#FFFFFF",
    tags: [
      { label: "Next.js", bgColor: "#F3F3F3", textColor: "#111111" },
      { label: "TypeScript", bgColor: "#9FB6C6", textColor: "#FFFFFF" },
      { label: "MongoDB", bgColor: "#DFF25E", textColor: "#111111" },
      { label: "Gemini AI", bgColor: "#9B6B9E", textColor: "#FFFFFF" },
    ],
    link: "https://intelli-blog-ai-blog-application.vercel.app/",
  },
  {
    id: 2,
    title: "MoneyMinder",
    category: "Financial Transaction Tracker",
    year: "Track income and expenses with category-wise insights, OAuth authentication, and a clean responsive dashboard.",
    image: projectTwo,
    cardBg: "#F1F2F4",
    tags: [
      { label: "MERN Stack", bgColor: "#8DA6B8", textColor: "#FFFFFF" },
      { label: "Shadcn UI", bgColor: "#F3F3F3", textColor: "#111111" },
      { label: "OAuth", bgColor: "#DFF25E", textColor: "#111111" },
      { label: "Cloudinary", bgColor: "#9B6B9E", textColor: "#FFFFFF" },
    ],
    link: "https://money-minder-puce.vercel.app/",
  },
  {
    id: 3,
    title: "Foot Locker",
    category: "Shoes E-Commerce Application",
    year: "Dynamic shoe store with product filters, cart, order placement, user authentication, and an admin panel.",
    image: projectThree,
    cardBg: "#F1F2F4",
    tags: [
      { label: "Full Stack", bgColor: "#8DA6B8", textColor: "#FFFFFF" },
      { label: "Supabase", bgColor: "#9B6B9E", textColor: "#FFFFFF" },
      { label: "E-Commerce", bgColor: "#F3F3F3", textColor: "#111111" },
    ],
    link: "https://foot-locker.vercel.app/",
  },
];

const otherProjects: OtherProject[] = [
  {
    id: 1,
    title: "Zümer Clothing",
    image: projectImaeOther,
    link: "#",
  },
  {
    id: 2,
    title: "Logoipsum",
    image: projectImaeOther,
    link: "#",
  },
  {
    id: 3,
    title: "Red Abstract",
    image: projectImaeOther,
    link: "#",
  },
  {
    id: 4,
    title: "Future Vision",
    image: projectImaeOther,
    link: "#",
  },
];

const getImgSrc = (img: any) => (typeof img === "string" ? img : img?.src);

const Projects = () => {
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: i * 0.12,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    }),
  };

  const marqueeItems = [...otherProjects, ...otherProjects];

  return (
    <DottedBackground
      invert
      className="bg-black w-full max-w-full py-16 sm:py-20 lg:py-28 overflow-hidden"
    >
      {/* ================= TOP HEADER ================= */}
      <div className="max-w-[100%] xl:max-w-[88%] mx-auto px-4 sm:px-6 xl:px-0 flex flex-col items-center text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0}
          variants={fadeUp}
          className="flex flex-col items-center"
        >
          <span className="bg-[#8E96A0] text-[#101010] font-primary text-base sm:text-lg font-medium px-5 py-1.5 rounded-full shadow-sm">
            Projects
          </span>

          <h2 className="font-primary text-white font-medium text-4xl sm:text-5xl lg:text-[64px] leading-tight tracking-tight mt-4">
            What I’m Proud of
          </h2>

          <p className="font-primary text-base sm:text-lg lg:text-xl text-neutral-400 lg:mt-4 
          mt-2 max-w-[520px] leading-relaxed">
            These are projects I’ve created, actively contributed to, or
            supported as an investor and partner.
          </p>
        </motion.div>
      </div>

      {/* ================= FEATURED PROJECT CARDS ================= */}
      <div className="max-w-[100%] xl:max-w-[88%] mx-auto px-4 sm:px-6 xl:px-0 mt-12 sm:mt-16 flex flex-col gap-8">
        {featuredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={index + 1}
            variants={fadeUp}
            style={{ backgroundColor: project.cardBg || "#FFFFFF" }}
            className="sticky top-6 rounded-[24px] sm:rounded-[32px] w-full p-6 sm:p-10 lg:px-14 lg:py-14 overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-6">
              
              {/* LEFT: Title, Category, Year */}
              <div className="w-full lg:w-[30%] text-center lg:text-left order-1">
                <h3 className="font-primary font-medium text-black text-2xl sm:text-4xl lg:text-[44px] leading-tight">
                  {project.title}
                </h3>
                <p className="font-primary text-neutral-600 text-lg sm:text-xl mt-2">
                  {project.category}
                </p>
                <p className="font-primary text-neutral-500 text-base sm:text-lg mt-1">
                  {project.year}
                </p>
              </div>

              {/* CENTER: Circular Image with Rotating Ring Image (Hero Style) */}
              <div className="w-full lg:w-[40%] flex items-center justify-center relative order-2 my-2 lg:my-0">
                
                {/* Fixed concentric wrapper */}
                <div className="relative flex items-center justify-center w-[230px] h-[230px] sm:w-[300px] sm:h-[300px] lg:w-[340px] lg:h-[340px]">
                  
                  {/* Rotating Dashed Ring Image */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
                    className="absolute inset-0 w-full h-full pointer-events-none select-none flex items-center justify-center"
                  >
                    <Image
                      src={circle}
                      alt="Circle Ring"
                      width={400}
                      height={400}
                      className="w-full h-full object-contain"
                    />
                  </motion.div>

                  {/* Main Static Circular Image */}
                  <div className="relative z-10 w-[190px] h-[190px] sm:w-[250px] sm:h-[250px] lg:w-[295px] lg:h-[295px] rounded-full overflow-hidden bg-neutral-300 shadow-md">
                    <Image
                      src={getImgSrc(project.image)}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

              </div>

              {/* RIGHT: Tags */}
              <div className="w-full lg:w-[30%] flex flex-wrap items-center justify-center lg:justify-end gap-3 order-3">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    style={{
                      backgroundColor: tag.bgColor,
                      color: tag.textColor,
                    }}
                    className="font-primary text-sm sm:text-base font-medium px-5 py-2 rounded-full shadow-sm whitespace-nowrap"
                  >
                    {tag.label}
                  </span>
                ))}
              </div>

            </div>
          </motion.div>
        ))}
      </div>

      {/* ================= OTHER PROJECTS (INFINITE SLIDER) ================= */}
      {/* <div className="mt-20 sm:mt-28 lg:mt-32">
        <motion.h3
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="font-primary text-white font-medium text-3xl sm:text-4xl lg:text-[44px] text-center px-4"
        >
          Other projects
        </motion.h3>

        <div className="relative w-full overflow-hidden mt-8 sm:mt-12 py-2">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 25,
            }}
            className="flex gap-5 sm:gap-6 w-max"
          >
            {marqueeItems.map((item, idx) => (
              <a
                key={`${item.id}-${idx}`}
                href={item.link || "#"}
                className="relative w-[300px] h-[200px] sm:w-[420px] sm:h-[270px] lg:w-[520px] lg:h-[330px] rounded-2xl overflow-hidden shrink-0 group cursor-pointer"
              >
                <Image
                  src={getImgSrc(item.image)}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                

                <div className="absolute bottom-4 left-4 right-4 z-10">
                  <p className="font-primary text-white font-medium text-lg sm:text-xl drop-shadow-md">
                    {item.title}
                  </p>
                </div>
              </a>
            ))}
          </motion.div>
        </div>
      </div> */}

    </DottedBackground>
  );
};

export default Projects;