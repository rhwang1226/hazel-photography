import { Mail, Phone, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import { site } from "@/lib/data/site";
import { FadeIn } from "@/components/ui/FadeIn";

const items = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s+/g, "")}` },
  {
    icon: InstagramIcon,
    label: "Instagram",
    value: site.instagram,
    href: site.instagramUrl,
  },
  { icon: MapPin, label: "Studio", value: site.location },
];

export function ContactInfo() {
  return (
    <div className="flex flex-col gap-10">
      <FadeIn>
        <p className="eyebrow mb-5">Say hello</p>
        <h2 className="font-display fluid-h2 leading-[1.05] max-w-[14ch]">
          Tell me about the session you&apos;re dreaming up.
        </h2>
      </FadeIn>

      <FadeIn delay={0.1}>
        <p className="text-muted leading-relaxed text-lg text-pretty max-w-md">
          Most replies land within 24 hours on weekdays. For rush timelines,
          write &ldquo;urgent&rdquo; in the message and I&apos;ll prioritise it.
        </p>
      </FadeIn>

      <FadeIn delay={0.2}>
        <ul className="flex flex-col gap-5 pt-6 border-t border-border">
          {items.map((item) => {
            const Icon = item.icon;
            const content = (
              <div className="group flex items-center gap-4">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-cream-deep text-ink group-hover:bg-ink group-hover:text-cream transition-colors">
                  <Icon size={16} />
                </span>
                <span>
                  <span className="block eyebrow text-muted">{item.label}</span>
                  <span className="block font-display text-xl">
                    {item.value}
                  </span>
                </span>
              </div>
            );
            return (
              <li key={item.label}>
                {item.href ? (
                  <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    {content}
                  </a>
                ) : (
                  content
                )}
              </li>
            );
          })}
        </ul>
      </FadeIn>
    </div>
  );
}
