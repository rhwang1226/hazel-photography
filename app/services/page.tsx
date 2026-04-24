import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { ServicesGrid } from "@/components/services/ServicesGrid";
import { ProcessTimeline } from "@/components/services/ProcessTimeline";

export const metadata = {
  title: "Services — Hazel Tao",
  description:
    "Headshots, graduation, events and editorial photography — pricing, inclusions and process.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-36 md:pt-44 pb-20 bg-cream">
        <div className="container-editorial">
          <FadeIn>
            <p className="eyebrow mb-5">Services & investment</p>
          </FadeIn>
          <AnimatedHeading
            as="h1"
            text="Sessions built around you."
            className="font-display fluid-display max-w-[18ch]"
          />
          <FadeIn delay={0.2}>
            <p className="mt-8 max-w-xl text-muted text-lg leading-relaxed text-pretty">
              Four core offerings, each fully customisable. Pricing starts at
              the figures below — a detailed quote is always provided after the
              first conversation.
            </p>
          </FadeIn>
        </div>
      </section>

      <ServicesGrid />
      <ProcessTimeline />
    </>
  );
}
