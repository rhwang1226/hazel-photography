"use client";

import { motion, useReducedMotion } from "framer-motion";
import { services } from "@/lib/data/services";
import { FadeIn } from "@/components/ui/FadeIn";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";

export function ServicesGrid() {
  const reduce = useReducedMotion();
  return (
    <section className="bg-cream pb-24">
      <div className="container-editorial">
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7">
          {services.map((s, i) => (
            <motion.li
              key={s.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{
                duration: reduce ? 0 : 0.8,
                delay: reduce ? 0 : (i % 2) * 0.08 + 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col gap-8 bg-cream-deep/60 border border-border hover:border-ink transition-colors duration-500 p-8 md:p-10 rounded-sm"
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="eyebrow mb-3">
                    0{i + 1} · {s.duration}
                  </p>
                  <h3 className="font-display text-4xl md:text-5xl leading-[1.05]">
                    {s.title}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <p className="eyebrow">From</p>
                  <p className="font-display text-2xl md:text-3xl mt-1">
                    {s.startingAt}
                  </p>
                </div>
              </div>

              <p className="text-muted leading-relaxed text-lg text-pretty max-w-prose">
                {s.blurb}
              </p>

              <ul className="flex flex-col gap-3 text-sm">
                {s.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-ink-soft"
                  >
                    <span className="mt-[3px] inline-flex items-center justify-center w-4 h-4 rounded-full bg-accent-soft text-accent-deep shrink-0">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-2 pt-6 border-t border-border flex items-center justify-between">
                <Link
                  href={`/contact?service=${s.id}`}
                  className="group/link inline-flex items-center gap-2 text-sm tracking-[0.14em] uppercase font-medium"
                >
                  Enquire about {s.title.toLowerCase()}
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-500 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                  />
                </Link>
              </div>

              <div className="pointer-events-none absolute inset-x-8 bottom-0 h-[1px] origin-left scale-x-0 bg-ink transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
