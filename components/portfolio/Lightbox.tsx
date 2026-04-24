"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/lib/data/photos";

export function Lightbox({
  photos,
  index,
  onClose,
  onChange,
}: {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onChange: (i: number) => void;
}) {
  const active = index !== null ? photos[index] : null;

  const next = useCallback(() => {
    if (index === null) return;
    onChange((index + 1) % photos.length);
  }, [index, onChange, photos.length]);

  const prev = useCallback(() => {
    if (index === null) return;
    onChange((index - 1 + photos.length) % photos.length);
  }, [index, onChange, photos.length]);

  useEffect(() => {
    if (index === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [index, next, prev, onClose]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/92 backdrop-blur-sm p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          onClick={onClose}
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-5 right-5 md:top-8 md:right-8 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-cream/10 text-cream hover:bg-cream hover:text-ink transition-colors"
          >
            <X size={18} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
            className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-cream/10 text-cream hover:bg-cream hover:text-ink transition-colors"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next image"
            className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-cream/10 text-cream hover:bg-cream hover:text-ink transition-colors"
          >
            <ChevronRight size={20} />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[min(1200px,100%)] h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="95vw"
                className="object-contain"
                priority
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-4 text-cream/80 text-xs tracking-[0.18em] uppercase pointer-events-none">
            <span>
              {(index! + 1).toString().padStart(2, "0")} /{" "}
              {photos.length.toString().padStart(2, "0")}
            </span>
            <span className="h-[1px] w-10 bg-cream/30" />
            <span>{active.category}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
