import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";

export const metadata = {
  title: "Contact — Hazel Tao",
  description:
    "Get in touch with Hazel Tao to book a headshot, graduation, event or editorial session.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-36 md:pt-44 pb-14 bg-cream">
        <div className="container-editorial">
          <FadeIn>
            <p className="eyebrow mb-5">Contact</p>
          </FadeIn>
          <AnimatedHeading
            as="h1"
            text="Let's start a conversation."
            className="font-display fluid-display max-w-[16ch]"
          />
        </div>
      </section>

      <section className="bg-cream pb-32">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          <div className="lg:col-span-5">
            <ContactInfo />
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
