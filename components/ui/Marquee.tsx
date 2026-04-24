"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

type MarqueeProps = {
  items: string[];
  speed?: number;
  className?: string;
  separator?: string;
};

export function Marquee({
  items,
  speed = 40,
  className,
  separator = "·",
}: MarqueeProps) {
  const reduce = useReducedMotion();
  const loop = [...items, ...items];

  return (
    <div className={cn("w-full overflow-hidden", className)}>
      <motion.div
        className="flex whitespace-nowrap"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={
          reduce
            ? undefined
            : {
                duration: speed,
                ease: "linear",
                repeat: Infinity,
              }
        }
      >
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="font-display flex items-center fluid-h2 pr-10"
          >
            <span>{item}</span>
            <span className="px-10 text-accent">{separator}</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
