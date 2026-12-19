import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Filterable demonstration gallery of royalty-free bakery, cake, pastry, and café photography for the Gostoso Bakery website concept.",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">
        Gallery
      </p>
      <h1 className="mt-2 font-serif text-4xl md:text-5xl">
        Bakery, cakes, savory bites, and café moments
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-espresso-soft">
        Filter the showcase, then open any image in a lightbox preview. All
        photography is royalty-free stock selected for this independent concept.
      </p>
      <div className="mt-8">
        <GalleryGrid />
      </div>
    </div>
  );
}
