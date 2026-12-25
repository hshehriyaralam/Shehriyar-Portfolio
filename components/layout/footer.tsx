
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useForm } from "react-hook-form";

import DottedBackground from "../common/dottedBackground";
import SlideButton from "../common/slideButton";
import circleShort from "@/public/images/ellipse-17.png";
import profileImage from "@/public/image/shehriyar_profile_footer.jpg";

import {
  footerData,
  heroData,
  socialIcons,
  socialLinks,
} from "@/components/data/data";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  description: string;
};

const Footer = () => {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [status, setStatus] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<FormValues>();

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: (i: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        delay: i * 0.08,
        ease: [0.22, 1, 0.36, 1] as [
          number,
          number,
          number,
          number
        ],
      },
    }),
  };

  const onSubmit = async (formData: FormValues) => {
    setStatus("");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus("Contact form is not configured. Please try again later.");
      return;
    }

    const message = [
      "PORTFOLIO CONTACT REQUEST",
      "-------------------------",
      "",
      `Name: ${formData.name}`,
      `Phone: ${formData.phone.trim() || "Not provided"}`,
      "",
      "DESCRIPTION",
      formData.description,
    ].join("\n");

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `Portfolio inquiry from ${formData.name}`,
            from_name: "Portfolio Contact Form",
            replyto: formData.email,
            email: formData.email,
            message,
          }),
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("Message sent successfully!");
        reset();
      } else {
        setStatus("Failed to send message. Please try again.");
      }
    } catch {
      setStatus("Something went wrong. Please try again.");
    }
  };

  return (
    <footer id="contact" className="w-full overflow-hidden">
      <DottedBackground
        invert
        className="w-full bg-[#222121] text-white py-16 lg:py-18 px-10 overflow-hidden"
      >
        <div className="w-full mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-start">

            {/* Left Section */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left lg:min-h-[580px] lg:justify-between">

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={0}
                variants={fadeUp}
                className="flex flex-col items-center lg:items-start"
              >
                <span className="bg-[#C6C7C9] text-black font-primary text-base sm:text-lg font-medium px-5 py-1.5 rounded-full">
                  {footerData.label}
                </span>

                <h2 className="font-primary text-white font-semibold text-4xl sm:text-5xl lg:text-[64px] leading-tight tracking-tight mt-4">
                  {footerData.heading}
                </h2>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={1}
                variants={fadeUp}
                className="flex flex-col items-center lg:items-start mt-12 lg:mt-0"
              >
                <div className="relative w-[76px] h-[76px] sm:w-[92px] sm:h-[92px] flex items-center justify-center mb-4 shrink-0">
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
                      src={circleShort}
                      alt="Circle Ring"
                      width={200}
                      height={200}
                      className="w-full h-full object-contain"
                    />
                  </motion.div>

                  <div className="relative z-10 w-[85%] h-[85%] rounded-full overflow-hidden bg-neutral-800">
                    <Image
                      src={profileImage}
                      alt={heroData.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                <h3 className="font-primary font-medium text-2xl sm:text-3xl text-white">
                  {heroData.name}
                </h3>

                <div className="lg:max-w-[500px] flex flex-col lg:flex-row lg:flex-wrap items-center lg:items-start gap-2.5 mt-5">
                  {footerData.skills.map((chip) => (
                    <span
                      key={chip.label}
                      style={{
                        backgroundColor: chip.bg,
                        color: chip.text,
                      }}
                      className="font-primary text-base sm:text-lg font-medium px-5 py-2 rounded-full whitespace-nowrap"
                    >
                      {chip.label}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Section */}
            <div className="w-full flex flex-col items-center lg:items-start">

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={2}
                variants={fadeUp}
                className="w-full flex flex-col items-center lg:items-start"
              >
                <a
                  href={`mailto:${footerData.email}`}
                  className="font-primary text-2xl sm:text-3xl lg:text-[32px] font-medium text-white hover:text-neutral-300 transition-colors"
                >
                  {footerData.email}
                </a>

                <div className="flex items-center gap-4 mt-6 text-white">
                  {socialLinks.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.footerName}
                      className="hover:text-neutral-400 hover:scale-110 transition-all duration-200"
                    >
                      <svg
                        viewBox={socialIcons[social.icon].viewBox}
                        fill="currentColor"
                        className={socialIcons[social.icon].footerClass}
                      >
                        <path d={socialIcons[social.icon].path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.form
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={3}
                variants={fadeUp}
                onSubmit={handleSubmit(onSubmit)}
                className="w-full mt-12 sm:mt-16"
              >
                <p className="font-primary text-xl sm:text-2xl text-neutral-400 mb-7 text-center lg:text-left">
                  {footerData.messageLabel}
                </p>

                <div className="flex flex-col gap-7">
                  {footerData.formFields.map((field) => {
                    const className =
                      "w-full bg-transparent border-b border-neutral-700 py-4 text-white placeholder-neutral-400 font-primary text-lg sm:text-xl focus:outline-none focus:border-white transition-colors";

                    return field.type === "textarea" ? (
                      <textarea
                        key={field.name}
                        {...register(field.name, {
                          required: field.required,
                        })}
                        rows={4}
                        placeholder={field.placeholder}
                        className={`${className} resize-none`}
                      />
                    ) : (
                      <input
                        key={field.name}
                        type={field.type}
                        {...register(field.name, {
                          required: field.required,
                        })}
                        placeholder={field.placeholder}
                        className={className}
                      />
                    );
                  })}
                </div>

                <div className="mt-9 flex flex-col sm:flex-row items-center gap-6">
                  <SlideButton
                    type="submit"
                    text={isSubmitting ? "Sending..." : footerData.sendMessageLabel}
                    bgColor="white"
                    textColor="black"
                    arrowColor="white"
                    arrowBg="black"
                  />
                </div>

                {status && (
                  <p
                    role="status"
                    className={`mt-5 text-sm font-primary ${
                      status.includes("successfully")
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {status}
                  </p>
                )}
              </motion.form>
            </div>
          </div>
        </div>
      </DottedBackground>
    </footer>
  );
};

export default Footer;
