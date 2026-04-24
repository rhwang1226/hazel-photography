"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { photos, categoryLabels, type PhotoCategory } from "@/lib/data/photos";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { FadeIn } from "@/components/ui/FadeIn";

const order: PhotoCategory[] = [
  "headshots",
  "graduation",
  "events",
  "portrait",
  "editorial",
];

export function CategoryStrip() {
  const cards = order.map((cat) => {
    const img = photos.find((p) => p.category === cat && p.featured) ??
      photos.find((p) => p.category === cat)!;
    return { cat, img };
  });

  return (
    <section className="relative bg-cream-deep py-28 md:py-36 overflow-hidden">
      <div className="container-editorial">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div className="flex flex-col gap-5">
            <FadeIn>
              <p className="eyebrow">Fields of work</p>
            </FadeIn>
            <AnimatedHeading
              text="Every session, a world of its own."
              className="font-display fluid-h2 max-w-[20ch]"
            />
          </div>
          <FadeIn delay={0.15}>
            <p className="max-w-sm text-muted text-base leading-relaxed">
              From a quiet headshot on a Tuesday morning to a thousand-person
              gala — each category is approached with the same care.
            </p>
          </FadeIn>
        </div>

        <FadeIn>
          <ul className="flex gap-5 md:gap-7 overflow-x-auto pb-6 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {cards.map(({ cat, img }, i) => (
              <motion.li
                key={cat}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="snap-start shrink-0 w-[78%] sm:w-[48%] lg:w-[28%]"
              >
                <Link
                  href={`/portfolio?category=${cat}`}
                  className="group block"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ink/5">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width:1024px) 28vw, (min-width:640px) 48vw, 78vw"
                      className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                    <div className="absolute inset-0 flex items-end p-6">
                      <div className="flex items-end justify-between w-full gap-4 text-cream">
                        <p className="font-display text-2xl md:text-3xl">
                          {categoryLabels[cat]}
                        </p>
                        <span className="text-xs tracking-[0.18em] uppercase opacity-80">
                          0{i + 1} →
                        </span>
                      </div>
                    </div>
                    <div className="pointer-events-none absolute inset-0 ring-0 ring-cream/0 transition-all duration-500 group-hover:ring-[6px] group-hover:ring-cream/10" />
                  </div>
                </Link>
              </motion.li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
