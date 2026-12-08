"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

export type GalleryImage = { src: string; alt: string; category: string };

export default function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(images.map((i) => i.category).filter(Boolean)))],
    [images]
  );
  const [active, setActive] = useState("All");
  const [open, setOpen] = useState<number | null>(null);

  const shown = useMemo(
    () => (active === "All" ? images : images.filter((i) => i.category === active)),
    [images, active]
  );

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) =>
      setOpen((o) => (o === null ? o : (o + d + shown.length) % shown.length)),
    [shown.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  if (images.length === 0) {
    return (
      <p className="text-[#8a8a8a]">
        No designs yet. Upload images to <code>public/gallery/</code> on GitHub.
      </p>
    );
  }

  return (
    <>
      {categories.length > 2 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full border px-4 py-1.5 text-sm capitalize transition ${
                active === c
                  ? "border-white bg-white text-black"
                  : "border-white/10 text-[#999] hover:border-white/30"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {shown.map((img, i) => (
          <button
            key={img.src}
            onClick={() => setOpen(i)}
            className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl bg-[#1a1a1a] ring-1 ring-white/5 transition hover:ring-white/25"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.src} alt={img.alt} loading="lazy" className="h-auto w-full" />
          </button>
        ))}
      </div>

      {open !== null && shown[open] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={shown[open].src}
            alt={shown[open].alt}
            className="max-h-[88vh] max-w-full rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 rounded-full bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20"
          >
            Close
          </button>
          {shown.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); step(-1); }}
                aria-label="Previous"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-white hover:bg-white/20"
              >
                ‹
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); step(1); }}
                aria-label="Next"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-4 py-3 text-white hover:bg-white/20"
              >
                ›
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
