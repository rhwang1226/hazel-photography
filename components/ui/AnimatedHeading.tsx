"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils/cn";

type AnimatedHeadingProps = {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
};

export function AnimatedHeading({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  stagger = 0.08,
  once = true,
}: AnimatedHeadingProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        delayChildren: reduce ? 0 : delay,
        staggerChildren: reduce ? 0 : stagger,
      },
    },
  };

  const word: Variants = {
    hidden: { y: reduce ? 0 : "110%" },
    show: {
      y: "0%",
      transition: { duration: reduce ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const MotionTag = motion[Tag];

  return (
    <MotionTag
      className={cn("flex flex-wrap", className)}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-10% 0px" }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          className="relative inline-block overflow-hidden pb-[0.12em] pr-[0.28em] leading-[1.02]"
          aria-hidden
        >
          <motion.span className="inline-block will-change-transform" variants={word}>
            {w}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
