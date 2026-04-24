"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { FadeIn } from "@/components/ui/FadeIn";

const principles = [
  {
    title: "Presence over performance",
    body: "Good portraits start with calm. I direct softly, leave room for silence, and let the camera catch what's already there.",
  },
  {
    title: "Light, treated like material",
    body: "I shape sessions around the hour and the window. Most of my favourite photos happen in the ten minutes just before we stop.",
  },
  {
    title: "Honesty, quietly styled",
    body: "I'll help with wardrobe, posing, and pace, but never enough to change the person in front of me. The goal is always you, just more yourself.",
  },
];

export function PhilosophyList() {
  const reduce = useReducedMotion();
  return (
    <section className="bg-cream-deep py-28 md:py-36">
      <div className="container-editorial">
        <FadeIn>
          <p className="eyebrow mb-5">Working philosophy</p>
        </FadeIn>
        <AnimatedHeading
          text="Three things I keep close."
          className="font-display fluid-h2 max-w-[18ch]"
        />

        <ul className="mt-16 md:mt-24 flex flex-col">
          {principles.map((p, i) => (
            <motion.li
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{
                duration: reduce ? 0 : 0.9,
                delay: reduce ? 0 : i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group grid grid-cols-12 gap-4 md:gap-10 py-10 md:py-14 border-t border-border-strong last:border-b"
            >
              <div className="col-span-2 md:col-span-1">
                <span className="font-display text-2xl md:text-3xl text-accent-deep italic">
                  0{i + 1}
                </span>
              </div>
              <div className="col-span-10 md:col-span-6">
                <h3 className="font-display text-3xl md:text-4xl leading-[1.1]">
                  {p.title}
                </h3>
              </div>
              <div className="col-span-12 md:col-span-5 md:col-start-8">
                <p className="text-muted leading-relaxed text-lg text-pretty">
                  {p.body}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
