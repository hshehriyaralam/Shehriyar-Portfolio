"use client";

import { motion, type Variants } from "framer-motion";
import type { HeadingsProps } from "@/types/section";

const fadeInOut: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const Headings = ({
    batch,
    heading,
    description
}: HeadingsProps) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      variants={fadeInOut}
      className="flex flex-col items-center lg:items-start text-center lg:text-left"
    >
            <span className="bg-white text-neutral-600  font-primary text-lg 
             font-medium  px-4.5 py-1.5 rounded-full shadow-sm ">
              {batch}
            </span>
            <h2 className="font-primary text-black font-medium lg:text-6xl   text-4xl  leading tracking-tight mt-4">
                {heading}
              
            </h2>
            <p className="font-primary lg:text-xl  text-lg  text-neutral-700  mt-5 max-w-[440px]">
                {description}
            </p>
    </motion.div>
  )
}

export default Headings