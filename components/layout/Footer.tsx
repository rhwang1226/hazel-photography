import Link from "next/link";
import { Mail } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import { site } from "@/lib/data/site";
import { FadeIn } from "@/components/ui/FadeIn";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-cream-deep border-t border-border-strong">
      <div className="container-editorial py-20 md:py-28">
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
            <div className="md:col-span-6 flex flex-col gap-6">
              <p className="eyebrow">Now booking — {year + 1} calendar</p>
              <h3 className="font-display fluid-h2 text-balance max-w-[22ch]">
                Let&apos;s make something quietly extraordinary.
              </h3>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 text-ink w-fit"
              >
                <span className="font-display text-2xl italic">
                  Start a conversation
                </span>
                <span className="relative h-[1px] w-10 bg-ink transition-all duration-500 group-hover:w-20" />
              </Link>
            </div>

            <div className="md:col-span-3 flex flex-col gap-3">
              <p className="eyebrow">Studio</p>
              <p className="font-display text-xl">{site.location}</p>
              <p className="text-muted leading-relaxed text-sm">
                By appointment.
                <br />
                Available for travel, globally.
              </p>
            </div>

            <div className="md:col-span-3 flex flex-col gap-3">
              <p className="eyebrow">Contact</p>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 font-display text-xl hover:text-accent-deep transition-colors"
              >
                <Mail size={16} />
                {site.email}
              </a>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
              >
                <InstagramIcon size={14} />
                {site.instagram}
              </a>
            </div>
          </div>
        </FadeIn>

        <div className="hairline mt-16 mb-8 opacity-60" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-muted tracking-wide">
          <p>
            © {year} Hazel Tao Photography. Website developed and designed by{" "}
            <a href="https://robinhwang.net" target="_blank" rel="noopener noreferrer">Robin Hwang</a>.
          </p>
          <p className="uppercase tracking-[0.2em]">
            Crafted with care in Ann Arbor
          </p>
        </div>
      </div>
    </footer>
  );
}
