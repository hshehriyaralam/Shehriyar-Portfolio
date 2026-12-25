"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  type Variants,
} from "framer-motion";
import circle from "@/public/images/ellipse-17.png";
import DottedBackground from "@/components/common/dottedBackground";
import { educationData, educationSection } from "@/components/data/data";
import type { EducationItem, ImageSource } from "@/types/section";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 35 },
  visible: (index: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: index * 0.1,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const getImgSrc = (image: ImageSource) =>
  typeof image === "string" ? image : image.src;

const EducationCard = ({ item }: { item: EducationItem }) => {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const title = item.institution || item.qualification;
  const subtitle = item.institution
    ? [item.qualification, item.fieldOfStudy].filter(Boolean).join(", ")
    : item.fieldOfStudy;
  const dates = [item.startDate, item.endDate].filter(Boolean).join(" → ");

  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
      <div className="relative w-[68px] h-[68px] sm:w-[76px] sm:h-[76px] flex items-center justify-center shrink-0">
        <motion.div
          whileInView={
            shouldReduceMotion ? undefined : { rotate: 360 }
          }
          viewport={{ amount: 0.15 }}
          transition={
            shouldReduceMotion
              ? undefined
              : { repeat: Infinity, ease: "linear", duration: 10 }
          }
          className="absolute inset-0"
        >
        <Image
          src={circle}
          alt=""
          aria-hidden="true"
          width={90}
          height={90}
          className="w-full h-full object-contain brightness-75"
        />
        </motion.div>
        <div className="relative z-10 w-[72%] h-[72%] rounded-full bg-[#d9dbe0] flex items-center justify-center overflow-hidden text-neutral-700">
          {item.logo ? (
            <Image
              src={getImgSrc(item.logo)}
              alt={title}
              fill
              sizes="56px"
              className="object-cover"
            />
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="w-7 h-7"
              aria-hidden="true"
            >
              <path d="m2 9 10-5 10 5-10 5L2 9Z" />
              <path d="M6 11v5c3.5 3 8.5 3 12 0v-5" />
              <path d="M22 9v6" />
            </svg>
          )}
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="font-primary font-medium text-black text-base sm:text-lg lg:text-xl leading-snug">
          {item.institutionUrl ? (
            <a
              href={item.institutionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {title}
            </a>
          ) : title}
        </h3>

        {subtitle && (
          <p className="font-primary text-neutral-600 text-sm sm:text-base mt-1">
            {subtitle}
          </p>
        )}
        {dates && (
          <p className="font-primary text-neutral-500 text-sm mt-1">{dates}</p>
        )}
        {item.grade && (
          <p className="font-primary text-neutral-600 text-sm mt-2">
            {educationSection.gradeLabel}: {item.grade}
          </p>
        )}
        {item.activitiesAndSocieties && (
          <p className="font-primary text-neutral-600 text-sm mt-2">
            {educationSection.activitiesLabel}: {item.activitiesAndSocieties}
          </p>
        )}
        {item.description && (
          <p className="font-primary text-neutral-600 text-sm sm:text-base leading-relaxed mt-2">
            {item.description}
          </p>
        )}

        {!!item.skills?.length && (
          <div className="mt-3">
            <p className="font-primary text-xs font-medium uppercase tracking-wide text-neutral-500">
              {educationSection.skillsLabel}
            </p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-2">
              {item.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-[#F1F2F4] px-3 py-1 text-xs sm:text-sm text-neutral-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {!!item.media?.length && (
          <div className="mt-3">
            <p className="font-primary text-xs font-medium uppercase tracking-wide text-neutral-500">
              {educationSection.mediaLabel}
            </p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-2">
              {item.media.map((media) => (
                <a
                  key={media.url}
                  href={media.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-neutral-700 underline underline-offset-4"
                >
                  {media.title}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Education = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });

  return (
    <DottedBackground
      invert
      className="w-full bg-[#222121] text-white"
    >
    <section id="education" className="relative w-full max-w-full py-16 sm:py-20 lg:py-28 px-4 sm:px-6 md:px-12 overflow-hidden font-primary">
      <div className="max-w-[95%] xl:max-w-[88%] mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="flex flex-col items-center text-center"
        >
          <span className="bg-[#C6C7C9] text-black font-primary text-sm sm:text-base font-medium px-5 py-1.5 rounded-full shadow-sm">
            {educationSection.label}
          </span>
          <h2 className="font-primary text-white font-semibold text-4xl sm:text-5xl lg:text-[60px] leading-tight tracking-tight mt-4">
            {educationSection.heading}
          </h2>
          <p className="font-primary text-base lg:text-xl text-neutral-300 mt-4 max-w-[420px] leading-relaxed">
            {educationSection.description}
          </p>
        </motion.div>

        <div ref={timelineRef} className="relative mt-14 sm:mt-16 lg:mt-24">
          {educationData.length > 0 ? (
            <>
              <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[1.5px] bg-neutral-600" />
              <motion.div
                style={{ scaleY: scrollYProgress }}
                className="hidden lg:block origin-top absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-neutral-200"
              />
              <div className="flex flex-col gap-7 lg:gap-14 relative z-10">
                {educationData.map((item, index) => (
                  <div key={item.id} className="relative flex justify-center lg:block">
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.35, delay: 0.15 }}
                      className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-neutral-300 z-20"
                    />
                    <motion.div
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.25 }}
                      custom={index + 1}
                      variants={fadeUp}
                      className={`w-full lg:w-[calc(50%-2.75rem)] bg-white rounded-[22px] px-5 py-6 sm:px-7 shadow-sm hover:shadow-md transition-shadow duration-300 ${
                        index % 2 === 0 ? "lg:mr-auto" : "lg:ml-auto"
                      }`}
                    >
                      <EducationCard item={item} />
                    </motion.div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="rounded-[22px] bg-white px-5 py-8 text-center font-primary text-sm sm:text-base text-neutral-500 shadow-sm">
              {educationSection.emptyMessage}
            </p>
          )}
        </div>
      </div>
    </section>
    </DottedBackground>
  );
};

export default Education;
