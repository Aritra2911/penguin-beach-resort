"use client";

import { motion } from "framer-motion";

export const MotionDiv = motion.div;
export const MotionHeader = motion.header;

export const fadeUp = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-10% 0px -10% 0px" },
  transition: { duration: 0.6, ease: [0.21, 0.8, 0.21, 1] }
} as const;

