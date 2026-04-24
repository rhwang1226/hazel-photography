"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/lib/data/testimonials";
import { FadeIn } from "@/components/ui/FadeIn";

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const active = testimonials[index];

  useEffect(() => {
    const id = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(id);
  }, []);

  const go = (n: number) => {
    setDirection(n > index ? 1 : -1);
    setIndex((n + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative bg-cream py-28 md:py-40 overflow-hidden">
      <div className="container-editorial">
        <FadeIn>
          <p className="eyebrow mb-10">Kind words</p>
        </FadeIn>

        <div className="relative min-h-[280px] md:min-h-[240px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.figure
              key={active.id}
              custom={direction}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-5xl"
            >
              <blockquote className="font-display text-3xl md:text-5xl leading-[1.1] tracking-tight text-balance">
                <span className="text-accent">&ldquo;</span>
                {active.quote}
                <span className="text-accent">&rdquo;</span>
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <span className="h-[1px] w-12 bg-ink" />
                <span>
                  <span className="block font-medium text-ink">
                    {active.author}
                  </span>
                  <span className="block text-sm text-muted mt-1">
                    {active.role}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-14 flex items-center gap-6">
          <div className="flex items-center gap-2">
            <button
              onClick={() => go(index - 1)}
              aria-label="Previous testimonial"
              className="group inline-flex items-center justify-center w-11 h-11 rounded-full border border-border-strong hover:bg-ink hover:text-cream hover:border-ink transition-colors"
            >
              <ArrowLeft
                size={16}
                className="transition-transform duration-300 group-hover:-translate-x-0.5"
              />
            </button>
            <button
              onClick={() => go(index + 1)}
              aria-label="Next testimonial"
              className="group inline-flex items-center justify-center w-11 h-11 rounded-full border border-border-strong hover:bg-ink hover:text-cream hover:border-ink transition-colors"
            >
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </button>
          </div>

          <div className="flex items-center gap-2 ml-2">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                onClick={() => go(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className="relative h-[2px] w-8 bg-border-strong overflow-hidden"
              >
                <motion.span
                  className="absolute inset-y-0 left-0 bg-ink"
                  initial={false}
                  animate={{ width: i === index ? "100%" : "0%" }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
              </button>
            ))}
          </div>

          <p className="ml-auto text-xs tracking-[0.2em] uppercase text-muted">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(testimonials.length).padStart(2, "0")}
          </p>
        </div>
      </div>
    </section>
  );
}
