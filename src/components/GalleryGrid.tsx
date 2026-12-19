"use client";

import { useEffect, useState } from "react";
import { SiteImage } from "@/components/SiteImage";
import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  type GalleryFilter,
  type GalleryItem,
} from "@/lib/gallery";

export function GalleryGrid() {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [active, setActive] = useState<GalleryItem | null>(null);

  const items =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {GALLERY_FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`tap-target shrink-0 rounded-full px-4 text-sm font-semibold ${
              filter === item
                ? "bg-espresso text-cream"
                : "bg-white text-espresso ring-1 ring-espresso/10"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm leading-6 text-espresso-soft">
        Royalty-free stock photography for this demonstration. These images are
        not photographs of Gostoso Bakery.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item)}
            className="card-shadow overflow-hidden rounded-3xl bg-white text-left"
          >
            <div className="relative h-56">
              <SiteImage
                src={item.src}
                alt={item.alt}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
                {item.category}
              </p>
              <p className="mt-1 font-medium">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {active ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-espresso/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-cream"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-[60vh] min-h-72">
              <SiteImage
                src={active.src}
                alt={active.alt}
                sizes="100vw"
                className="object-contain bg-espresso"
              />
            </div>
            <div className="flex items-start justify-between gap-4 p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
                  {active.category}
                </p>
                <p className="mt-1 font-serif text-2xl">{active.caption}</p>
                <p className="mt-2 text-sm text-espresso-soft">{active.alt}</p>
              </div>
              <button
                type="button"
                className="tap-target rounded-full bg-espresso px-4 text-sm font-semibold text-cream"
                onClick={() => setActive(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
