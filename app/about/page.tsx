import { AboutSection } from "@/components/about/AboutSection";
import { PhilosophyList } from "@/components/about/PhilosophyList";

export const metadata = {
  title: "About — Hazel Tao",
  description:
    "Hazel Tao is an Ann Arbor-based photographer working across headshots, graduation, events and editorial.",
};

export default function AboutPage() {
  return (
    <>
      <AboutSection />
      <PhilosophyList />
    </>
  );
}
