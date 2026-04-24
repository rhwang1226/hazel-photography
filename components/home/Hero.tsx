"use client";

import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { heroImage } from "@/lib/data/photos";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.15]);
  const overlay = useTransform(scrollYProgress, [0, 1], [0.35, 0.7]);

  return (
    <section
      ref={ref}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink text-cream"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Image
          src={heroImage}
          alt="Portrait of Hazel Tao standing in a museum gallery"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <motion.div
        style={{ opacity: overlay }}
        className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/10 to-ink/70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />

      <div className="relative z-10 flex h-full flex-col justify-between container-editorial pt-36 pb-12">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="eyebrow"
          style={{ color: "#fff" }}
        >
          Hazel Tao — Photographer · Est. 2025
        </motion.p>

        <div className="flex flex-col gap-8">
          <AnimatedHeading
            as="h1"
            text="Quiet moments, boldly remembered."
            className="font-display fluid-display text-cream max-w-[16ch]"
            delay={0.2}
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-8"
          >
            <p className="max-w-md text-cream/85 text-lg leading-relaxed text-pretty">
              Editorial portraits, graduation, events and brand stories —
              photographed with warmth, candour, and an unhurried eye.
            </p>
            <div className="flex items-center gap-3 text-cream/80">
              <span className="eyebrow text-cream/60">Scroll</span>
              <motion.span
                animate={reduce ? undefined : { y: [0, 6, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-flex"
              >
                <ArrowDown size={18} />
              </motion.span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
