"use client";

import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Marquee } from "@/components/ui/Marquee";
import { ArrowUpRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative bg-ink text-cream py-28 md:py-40 overflow-hidden">
      <div className="container-editorial">
        <FadeIn>
          <p className="eyebrow text-cream/70 mb-6">Let&apos;s work together</p>
        </FadeIn>

        <AnimatedHeading
          text="Let's create something together."
          className="font-display fluid-display text-cream max-w-[18ch]"
        />

        <FadeIn delay={0.2} className="mt-12 flex flex-col sm:flex-row gap-4">
          <MagneticButton
            href="/contact"
            className="bg-cream text-ink hover:bg-accent-soft"
          >
            Start a project <ArrowUpRight size={16} />
          </MagneticButton>
          <MagneticButton href="/portfolio" variant="ghost">
            <span className="text-cream/90 border-cream/30">
              See the portfolio
            </span>
          </MagneticButton>
        </FadeIn>
      </div>

      <div className="mt-24 md:mt-32 border-t border-cream/10 pt-14 pb-4 text-cream/90">
        <Marquee
          items={[
            "Headshots",
            "Graduation",
            "Events",
            "Portrait",
            "Editorial",
            "Brand",
            "Weddings",
          ]}
          separator="✦"
          speed={55}
        />
      </div>
    </section>
  );
}
