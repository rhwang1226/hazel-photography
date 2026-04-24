"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  AnimatePresence,
} from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/data/site";
import { cn } from "@/lib/utils/cn";

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = pathname === "/";

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  const solid = scrolled || !isHome || mobileOpen;

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-500",
        solid
          ? "bg-cream/85 backdrop-blur-md border-b border-border"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="container-editorial">
        <nav
          className={cn(
            "flex items-center justify-between transition-all duration-500",
            solid ? "py-4" : "py-6"
          )}
        >
          <Link
            href="/"
            className={cn(
              "font-display text-xl tracking-tight transition-colors duration-500",
              solid || !isHome ? "text-ink" : "text-cream"
            )}
          >
            <span className="italic font-[450]">Hazel</span>{" "}
            <span className="opacity-70">Tao</span>
          </Link>

          <ul className="hidden md:flex items-center gap-9">
            {site.nav.map((item) => {
              const href = item.href as string;
              const active =
                href === pathname ||
                (href !== "/" && pathname.startsWith(href));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "group relative text-[13px] tracking-[0.14em] uppercase font-medium transition-colors duration-500",
                      solid || !isHome ? "text-ink" : "text-cream"
                    )}
                  >
                    <span>{item.label}</span>
                    <span
                      className={cn(
                        "absolute -bottom-1 left-0 h-[1px] bg-accent transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        active ? "w-full" : "w-0 group-hover:w-full"
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/contact"
            className={cn(
              "hidden md:inline-flex items-center gap-2 rounded-full border px-5 py-2 text-[12px] tracking-[0.14em] uppercase font-medium transition-all duration-500",
              solid || !isHome
                ? "border-ink text-ink hover:bg-ink hover:text-cream"
                : "border-cream/60 text-cream hover:bg-cream hover:text-ink"
            )}
          >
            Book a session
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}
            className={cn(
              "md:hidden inline-flex items-center justify-center p-2 transition-colors",
              solid || !isHome ? "text-ink" : "text-cream"
            )}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-border bg-cream"
          >
            <ul className="container-editorial flex flex-col gap-1 py-6">
              {site.nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-3 font-display text-3xl tracking-tight text-ink hover:text-accent-deep transition-colors"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
