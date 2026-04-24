"use client";

import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef } from "react";
import { aboutPortrait } from "@/lib/data/photos";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { FadeIn } from "@/components/ui/FadeIn";

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0px", "0px"] : ["-40px", "60px"]
  );

  return (
    <section className="relative pt-36 md:pt-44 pb-28 bg-cream">
      <div className="container-editorial">
        <FadeIn>
          <p className="eyebrow mb-5">About</p>
        </FadeIn>
        <AnimatedHeading
          as="h1"
          text="Hi, I'm Hazel. I photograph people, warmly."
          className="font-display fluid-display max-w-[20ch]"
        />
      </div>

      <div className="container-editorial relative mt-20 md:mt-28 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
        <div ref={ref} className="md:col-span-5 relative">
          <motion.div style={{ y }} className="relative aspect-[4/5]">
            <Image
              src={aboutPortrait}
              alt="Portrait of Hazel Tao standing in a museum gallery"
              fill
              priority
              loading="eager"
              sizes="(min-width:1024px) 40vw, 90vw"
              className="object-cover rounded-sm"
            />
          </motion.div>
          <FadeIn delay={0.15}>
            <p className="eyebrow mt-5">Photographer · Ann Arbor</p>
          </FadeIn>
        </div>

        <div className="md:col-span-7 md:col-start-7 flex flex-col gap-6">
          <FadeIn>
            <p className="font-display text-2xl md:text-3xl leading-[1.25] text-balance">
              I believe the best photographs come from paying attention. To
              light, to the room, to the tiny shift when someone stops
              performing and simply <em className="italic">is</em>.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="text-muted leading-relaxed text-lg text-pretty">
              I&apos;ve been photographing professionally since 2025, working
              out of Ann Arbor with clients all across Michigan, New York City,
              New Orleans, and beyond.
              My work spans headshots, graduation portraits, events and
              editorial, all approached with the same unhurried care.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-muted leading-relaxed text-lg text-pretty">
              When I&apos;m not shooting, I&apos;m probably partying
              at LIVE Ann Arbor, eating some Raising Cane's, or running a
              matcha cafe.
            </p>
          </FadeIn>

          <FadeIn delay={0.3} className="mt-4 grid grid-cols-3 gap-6">
            <div>
              <p className="font-display text-4xl">1+</p>
              <p className="eyebrow mt-2">Years behind the lens</p>
            </div>
            <div>
              <p className="font-display text-4xl">100+</p>
              <p className="eyebrow mt-2">Sessions photographed</p>
            </div>
            <div>
              <p className="font-display text-4xl">4</p>
              <p className="eyebrow mt-2">Cities, so far</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
