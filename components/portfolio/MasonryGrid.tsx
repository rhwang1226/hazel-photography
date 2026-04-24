"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { Photo } from "@/lib/data/photos";
import { Expand } from "lucide-react";

export function MasonryGrid({
  photos,
  onOpen,
}: {
  photos: Photo[];
  onOpen: (index: number) => void;
}) {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 md:gap-7 [column-fill:_balance]">
      <AnimatePresence mode="popLayout">
        {photos.map((p, i) => (
          <motion.button
            layout
            key={p.id}
            type="button"
            onClick={() => onOpen(i)}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{
              duration: 0.7,
              delay: Math.min(i * 0.04, 0.4),
              ease: [0.22, 1, 0.36, 1],
              layout: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
            }}
            className="group relative mb-5 md:mb-7 block w-full break-inside-avoid overflow-hidden rounded-sm bg-ink/5 text-left"
            aria-label={`Open ${p.alt}`}
          >
            <div
              className="relative w-full"
              style={{ aspectRatio: `${p.width} / ${p.height}` }}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw"
                className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-500">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-cream text-ink">
                  <Expand size={14} />
                </span>
              </div>
              <div className="absolute left-4 bottom-4 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-500 text-cream text-xs tracking-[0.14em] uppercase">
                {p.category}
              </div>
            </div>
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}
