"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef } from "react";
import { featuredPhotos } from "@/lib/data/photos";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { ArrowUpRight } from "lucide-react";

function ParallaxImage({
  src,
  alt,
  range = [-40, 40],
  className,
  priority,
  sizes,
}: {
  src: string;
  alt: string;
  range?: [number, number];
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0px", "0px"] : [`${range[0]}px`, `${range[1]}px`]
  );

  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <motion.div style={{ y }} className="absolute -inset-y-16 inset-x-0">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes ?? "(min-width: 1024px) 40vw, 90vw"}
          className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04]"
        />
      </motion.div>
    </div>
  );
}

export function FeaturedWork() {
  const picks = featuredPhotos.slice(0, 3);

  return (
    <section className="relative bg-cream py-28 md:py-40">
      <div className="container-editorial relative">
        <div className="flex items-end justify-between gap-8 mb-16 md:mb-24">
          <div className="flex flex-col gap-5">
            <FadeIn>
              <p className="eyebrow">Selected work — 2025</p>
            </FadeIn>
            <AnimatedHeading
              as="h2"
              text="A quieter kind of storytelling."
              className="font-display fluid-h2 max-w-[18ch]"
            />
          </div>
          <FadeIn delay={0.2} className="hidden md:block">
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2 text-sm tracking-[0.14em] uppercase font-medium"
            >
              View full portfolio
              <span className="relative inline-flex overflow-hidden w-5 h-5">
                <ArrowUpRight
                  size={18}
                  className="absolute transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-4 group-hover:-translate-y-4"
                />
                <ArrowUpRight
                  size={18}
                  className="absolute -translate-x-4 translate-y-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0"
                />
              </span>
            </Link>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
          {picks[0] && (
            <FadeIn as="div" className="md:col-span-7 md:mt-0">
              <ParallaxImage
                src={picks[0].src}
                alt={picks[0].alt}
                className="aspect-[4/5] rounded-sm"
                priority
              />
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <p className="font-display text-xl">Studio light series</p>
                <p className="text-xs tracking-[0.14em] uppercase text-muted">
                  01 — Headshots
                </p>
              </div>
            </FadeIn>
          )}
          {picks[1] && (
            <FadeIn as="div" delay={0.15} className="md:col-span-5 md:mt-24">
              <ParallaxImage
                src={picks[1].src}
                alt={picks[1].alt}
                className="aspect-[4/5] rounded-sm"
              />
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <p className="font-display text-xl">Graduation, June</p>
                <p className="text-xs tracking-[0.14em] uppercase text-muted">
                  02 — Graduation
                </p>
              </div>
            </FadeIn>
          )}
          {picks[2] && (
            <FadeIn
              as="div"
              delay={0.25}
              className="md:col-span-8 md:col-start-3 md:-mt-8"
            >
              <ParallaxImage
                src={picks[2].src}
                alt={picks[2].alt}
                className="aspect-[16/10] rounded-sm"
              />
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <p className="font-display text-xl">
                  Evening gatherings — private events
                </p>
                <p className="text-xs tracking-[0.14em] uppercase text-muted">
                  03 — Events
                </p>
              </div>
            </FadeIn>
          )}
        </div>

        <FadeIn className="mt-12 md:hidden">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm tracking-[0.14em] uppercase font-medium"
          >
            View full portfolio <ArrowUpRight size={16} />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
