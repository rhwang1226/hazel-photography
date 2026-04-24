import { Hero } from "@/components/home/Hero";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { CategoryStrip } from "@/components/home/CategoryStrip";
import { TestimonialsCarousel } from "@/components/home/TestimonialsCarousel";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <CategoryStrip />
      <TestimonialsCarousel />
      <CTASection />
    </>
  );
}
