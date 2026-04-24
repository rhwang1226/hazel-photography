"use client";

import { useMemo, useState } from "react";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { CategoryFilter, type FilterValue } from "./CategoryFilter";
import { MasonryGrid } from "./MasonryGrid";
import { Lightbox } from "./Lightbox";
import { photosByCategory } from "@/lib/data/photos";

export function PortfolioView({ initial = "all" as FilterValue }) {
  const [filter, setFilter] = useState<FilterValue>(initial);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visible = useMemo(() => photosByCategory(filter), [filter]);

  return (
    <>
      <section className="pt-36 md:pt-44 pb-14 bg-cream">
        <div className="container-editorial">
          <FadeIn>
            <p className="eyebrow mb-5">Portfolio</p>
          </FadeIn>
          <AnimatedHeading
            as="h1"
            text="A body of work, warmly assembled."
            className="font-display fluid-display max-w-[18ch]"
          />
          <FadeIn delay={0.2}>
            <p className="mt-8 max-w-xl text-muted text-lg leading-relaxed text-pretty">
              Filter by category, or browse the whole collection. Click any
              image to open a larger view.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-cream pb-24">
        <div className="container-editorial">
          <FadeIn>
            <div className="sticky top-20 md:top-24 z-30 -mx-4 px-4 py-4 mb-12 bg-cream/85 backdrop-blur-sm">
              <CategoryFilter value={filter} onChange={setFilter} />
            </div>
          </FadeIn>

          <MasonryGrid photos={visible} onOpen={setLightboxIndex} />
        </div>
      </section>

      <Lightbox
        photos={visible}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />
    </>
  );
}
