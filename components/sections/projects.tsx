"use client";
import React from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useReducedMotion,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import DottedBackground from "../common/dottedBackground";
import circle from "@/public/images/ellipse.png";
import { featuredProjects, projectsSection } from "@/components/data/data";
import type { FeaturedProject, ImageSource } from "@/types/section";

const getImgSrc = (img: ImageSource) => (typeof img === "string" ? img : img.src);

type ProjectCardProps = {
  project: FeaturedProject;
  index: number;
  count: number;
  scrollProgress: MotionValue<number>;
  variants: Variants;
  shouldReduceMotion: boolean;
};

const ProjectCard = ({
  project,
  index,
  count,
  scrollProgress,
  variants,
  shouldReduceMotion,
}: ProjectCardProps) => {
  const start = index / count;
  const end = Math.min((index + 2) / count, 1);
  const scale = useTransform(scrollProgress, [start, end], [
    1,
    !shouldReduceMotion && index < count - 1 ? 0.9 : 1,
  ]);

  return (
    <motion.div
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "visible"}
      viewport={{ once: true }}
      custom={index + 1}
      variants={variants}
      style={{
        backgroundColor: project.cardBg || "#FFFFFF",
        scale,
        zIndex: index + 1,
        top: 24,
      }}
      className="sticky rounded-[24px] mt-30 sm:rounded-[32px] w-full p-6 sm:p-10 lg:px-14 lg:py-14 overflow-hidden shadow-2xl"
    >
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-6">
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

        <div className="w-full lg:w-[40%] flex items-center justify-center relative order-2 my-2 lg:my-0">
          <div className="relative flex items-center justify-center w-[230px] h-[230px] sm:w-[300px] sm:h-[300px] lg:w-[340px] lg:h-[340px]">
            <motion.div
              whileInView={shouldReduceMotion ? undefined : { rotate: 360 }}
              viewport={{ amount: 0.15 }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { repeat: Infinity, ease: "linear", duration: 30 }
              }
              className="absolute inset-0 w-full h-full pointer-events-none select-none flex items-center justify-center"
            >
              <Image
                src={circle}
                alt="Circle Ring"
                width={400}
                height={400}
                sizes="(max-width: 639px) 230px, (max-width: 1023px) 300px, 340px"
                className="w-full h-full object-contain"
              />
            </motion.div>

            <div className="relative z-10 w-[190px] h-[190px] sm:w-[250px] sm:h-[250px] lg:w-[295px] lg:h-[295px] rounded-full overflow-hidden bg-neutral-300 shadow-md">
              <Image
                src={getImgSrc(project.image)}
                alt={project.title}
                fill
                sizes="(max-width: 639px) 190px, (max-width: 1023px) 250px, 295px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="w-full lg:w-[30%] flex flex-wrap items-center justify-center lg:justify-end gap-3 order-3">
          {project.tags.map((tag, tagIndex) => (
            <span
              key={tagIndex}
              style={{ backgroundColor: tag.bgColor, color: tag.textColor }}
              className="font-primary text-sm sm:text-base font-medium px-5 py-2 rounded-full shadow-sm whitespace-nowrap"
            >
              {tag.label}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const projectStackRef = React.useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: projectStackRef,
    offset: ["start start", "end end"],
  });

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

  return (
    <DottedBackground
      invert
      className="bg-black w-full max-w-full py-16 sm:py-20 lg:py-28"
    >
      <div id="projects" className="max-w-[100%] xl:max-w-[88%] mx-auto px-4 sm:px-6 xl:px-0 flex flex-col items-center text-center">
        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "visible"}
          viewport={{ once: true }}
          custom={0}
          variants={fadeUp}
          className="flex flex-col items-center"
        >
          <span className="bg-[#8E96A0] text-[#101010] font-primary text-base sm:text-lg font-medium px-5 py-1.5 rounded-full shadow-sm">
            {projectsSection.label}
          </span>

          <h2 className="font-primary text-white font-medium text-4xl sm:text-5xl lg:text-[64px] leading-tight tracking-tight mt-4">
            {projectsSection.heading}
          </h2>

          <p className="font-primary text-base sm:text-lg lg:text-xl text-neutral-400 lg:mt-4 
          mt-2 max-w-[520px] leading-relaxed">
            {projectsSection.description}
          </p>
        </motion.div>
      </div>

      <div
        ref={projectStackRef}
        className="max-w-[100%] xl:max-w-[88%] mx-auto px-4 sm:px-6 xl:px-0 mt-12 sm:mt-16 flex flex-col gap-8"
      >
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            count={featuredProjects.length}
            scrollProgress={scrollYProgress}
            variants={fadeUp}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </div>

    </DottedBackground>
  );
};

export default Projects;