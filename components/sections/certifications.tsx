"use client";

import { useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import DottedBackground from "@/components/common/dottedBackground";
import circle from "@/public/images/ellipse-17.png";
import {
  certificationData,
  certificationSection,
} from "@/components/data/data";
import type { ImageSource } from "@/types/section";


const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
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

const getImageDimensions = (image: ImageSource) =>
  typeof image === "string"
    ? { width: 640, height: 360 }
    : { width: image.width, height: image.height };

const Certifications = () => {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [selectedImage, setSelectedImage] = useState<ImageSource | null>(null);

  return (
    <>
  <DottedBackground className="w-full bg-[#F1F2F4]">
  <section id="certifications" className="w-full py-16 sm:py-20 lg:py-28 px-4 sm:px-6 md:px-12 font-primary">
    <div className="max-w-[95%] xl:max-w-[88%] mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
        className="flex flex-col items-center text-center"
      >
        <span className="bg-white text-neutral-700 font-primary text-sm sm:text-base font-medium px-5 py-1.5 rounded-full shadow-sm">
          {certificationSection.label}
        </span>
        <h2 className="font-primary text-black/80 font-semibold text-4xl sm:text-5xl lg:text-[60px] leading-tight tracking-tight mt-4">
          {certificationSection.heading}
        </h2>
        <p className="font-primary text-base lg:text-xl text-neutral-700 mt-4 max-w-[520px] leading-relaxed">
          {certificationSection.description}
        </p>
      </motion.div>

      {certificationData.length ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7 mt-12 sm:mt-16">
          {certificationData.map((item, index) => {
            const certificateImage = item.certificateImage;
            const certificateImageDimensions = certificateImage
              ? getImageDimensions(certificateImage)
              : { width: 640, height: 360 };

            return (
              <motion.article
                key={item.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={index}
                variants={fadeUp}
                className="rounded-[22px] bg-white p-5 sm:p-7 shadow-sm hover:shadow-md transition-shadow"
              >
              <div className="flex items-center gap-3">
                <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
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
                    className="absolute inset-0"
                  >
                    <Image
                      src={circle}
                      alt=""
                      aria-hidden="true"
                      width={56}
                      height={56}
                      className="w-full h-full object-contain brightness-75"
                    />
                  </motion.div>
                  <div className="relative w-10 h-10 rounded-full bg-[#F1F2F4] overflow-hidden flex items-center justify-center text-neutral-700 font-medium">
                  {item.issuingOrganizationLogo ? (
                    <Image
                      src={getImgSrc(item.issuingOrganizationLogo)}
                      alt={`${item.issuingOrganization} logo`}
                      sizes="40px"
                      width={40}
                      height={40}
                      className="h-full w-full object-contain p-1"
                    />
                  ) : (
                    item.issuingOrganization.charAt(0)
                  )}
                  </div>
                </div>
                <div className="min-w-0">
                  <h3 className="font-primary font-medium text-black text-lg sm:text-xl leading-snug">
                    {item.name}
                  </h3>
                  <p className="font-primary text-neutral-600 text-sm sm:text-base mt-1">
                    {item.issuingOrganization}
                  </p>
                </div>
              </div>

              {certificateImage ? (
                <button
                  type="button"
                  onClick={() => setSelectedImage(certificateImage)}
                  aria-label={`View ${item.name} certificate`}
                  className="group relative mt-5 block aspect-[16/9] w-full cursor-zoom-in overflow-hidden rounded-xl border border-neutral-200 bg-[#F1F2F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-800"
                >
                  <Image
                    src={getImgSrc(certificateImage)}
                    alt={`${item.name} certificate`}
                    width={certificateImageDimensions.width}
                    height={certificateImageDimensions.height}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/0 font-medium text-white opacity-0 transition group-hover:bg-black/25 group-hover:opacity-100">
                    View certificate
                  </span>
                </button>
              ) : (
                <div className="relative mt-5 flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-xl border border-neutral-200 bg-[#F1F2F4] text-sm text-neutral-500">
                  {certificationSection.certificateImageLabel}
                </div>
              )}

              {(item.issueDate || item.expirationDate || item.doesNotExpire) && (
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mt-5 text-sm">
                  {item.issueDate && (
                    <div>
                      <dt className="text-neutral-500">
                        {certificationSection.issueDateLabel}
                      </dt>
                      <dd className="text-neutral-800">{item.issueDate}</dd>
                    </div>
                  )}
                  {(item.expirationDate || item.doesNotExpire) && (
                    <div>
                      <dt className="text-neutral-500">
                        {certificationSection.expirationDateLabel}
                      </dt>
                      <dd className="text-neutral-800">
                        {item.doesNotExpire
                          ? certificationSection.noExpirationLabel
                          : item.expirationDate}
                      </dd>
                    </div>
                  )}
                </dl>
              )}

              {item.credentialId && (
                <p className="mt-4 text-sm break-all">
                  <span className="text-neutral-500">
                    {certificationSection.credentialIdLabel}:{" "}
                  </span>
                  <span className="text-neutral-800">{item.credentialId}</span>
                </p>
              )}

              {item.credentialUrl && (
                <a
                  href={item.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm font-medium text-neutral-800 underline underline-offset-4 break-all"
                >
                  {certificationSection.credentialUrlLabel}
                </a>
              )}

              {!!item.skills?.length && (
                <div className="mt-5">
                  <p className="font-primary text-xs font-medium uppercase tracking-wide text-neutral-500">
                    {certificationSection.skillsLabel}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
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
              </motion.article>
            );
          })}
        </div>
      ) : (
        <p className="mt-12 sm:mt-16 rounded-[22px] bg-white px-5 py-8 text-center font-primary text-sm sm:text-base text-neutral-500 shadow-sm">
          {certificationSection.emptyMessage}
        </p>
      )}
    </div>
  </section>
  </DottedBackground>

  <AnimatePresence>
    {selectedImage && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setSelectedImage(null)}
        className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-8"
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.85, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={(event) => event.stopPropagation()}
          className="relative max-h-[88vh] max-w-[92vw] cursor-default overflow-hidden rounded-xl bg-white shadow-2xl"
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close certificate preview"
            className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/70 text-xl leading-none text-white transition-colors hover:bg-black"
          >
            ×
          </button>
          <Image
            src={getImgSrc(selectedImage)}
            alt="Certificate preview"
            width={getImageDimensions(selectedImage).width}
            height={getImageDimensions(selectedImage).height}
            sizes="(max-width: 92vw) 92vw, 1650px"
            className="block h-auto max-h-[88vh] w-auto max-w-[92vw] object-contain"
          />
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
    </>
  );
};

export default Certifications;
