import type { Metadata } from "next";
import { MenuExplorer } from "@/components/MenuExplorer";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Interactive demonstration menu for Gostoso Bakery with bilingual Brazilian bakery, café, and pastry items. Sample prices pending owner confirmation.",
};

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">
        Menu
      </p>
      <h1 className="mt-2 font-serif text-4xl md:text-5xl">
        A fast HTML menu for bakery, café, and coffee
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-espresso-soft">
        Filter by category or search in English or Portuguese. This is a
        demonstration menu, not a published price list from the bakery.
      </p>
      <div className="mt-8">
        <MenuExplorer />
      </div>
    </div>
  );
}
