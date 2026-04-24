"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef } from "react";
import { process } from "@/lib/data/services";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { FadeIn } from "@/components/ui/FadeIn";

export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });
  const height = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["100%", "100%"] : ["0%", "100%"]
  );

  return (
    <section className="relative bg-cream-deep py-28 md:py-36">
      <div className="container-editorial relative">
        <FadeIn>
          <p className="eyebrow mb-5">How it works</p>
        </FadeIn>
        <AnimatedHeading
          text="The process, four considered steps."
          className="font-display fluid-h2 max-w-[20ch]"
        />

        <div ref={ref} className="relative mt-20 md:mt-28 pl-8 md:pl-0">
          <div className="absolute left-3 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-border-strong" />
          <motion.div
            style={{ height }}
            className="absolute left-3 md:left-1/2 md:-translate-x-1/2 top-0 w-px bg-ink origin-top"
          />

          <ul className="flex flex-col gap-16 md:gap-24">
            {process.map((p, i) => {
              const alignLeft = i % 2 === 0;
              return (
                <motion.li
                  key={p.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20%" }}
                  transition={{
                    duration: reduce ? 0 : 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-20 items-start"
                >
                  <span className="absolute left-3 md:left-1/2 -translate-x-1/2 top-2 w-3 h-3 rounded-full bg-ink ring-4 ring-cream-deep" />
                  <div
                    className={
                      alignLeft
                        ? "md:pr-12 md:text-right"
                        : "md:col-start-2 md:pl-12"
                    }
                  >
                    <p className="eyebrow text-accent-deep">Step {p.step}</p>
                    <h3 className="mt-3 font-display text-3xl md:text-4xl leading-[1.1]">
                      {p.title}
                    </h3>
                    <p className="mt-4 text-muted leading-relaxed text-lg text-pretty max-w-md md:inline-block">
                      {p.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
