"use client";

import { useMemo, useState } from "react";
import { SiteImage } from "@/components/SiteImage";
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategory } from "@/lib/menu";

export function MenuExplorer({ compact = false }: { compact?: boolean }) {
  const [category, setCategory] = useState<MenuCategory | "All">(
    compact ? "Breads & Pão de Queijo" : "All",
  );
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const haystack = [
        item.nameEn,
        item.namePt,
        item.descriptionEn,
        item.descriptionPt,
        item.category,
      ]
        .join(" ")
        .toLowerCase();
      return matchesCategory && (!needle || haystack.includes(needle));
    }).slice(0, compact ? 6 : undefined);
  }, [category, compact, query]);

  return (
    <div>
      <div className="flex flex-col gap-3">
        {!compact ? (
          <label className="block">
            <span className="mb-2 block text-sm font-medium">Search the menu</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search pão de queijo, coxinha, latte..."
              className="tap-target w-full rounded-2xl border border-espresso/15 bg-white px-4 text-base outline-none ring-amber focus:ring-2"
            />
          </label>
        ) : null}
        <div className="flex flex-wrap gap-2">
          {(compact ? MENU_CATEGORIES : (["All", ...MENU_CATEGORIES] as const)).map(
            (item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`tap-target shrink-0 rounded-full px-4 text-sm font-semibold ${
                    active
                      ? "bg-espresso text-cream"
                      : "bg-white text-espresso ring-1 ring-espresso/10"
                  }`}
                >
                  {item}
                </button>
              );
            },
          )}
        </div>
      </div>

      <p className="mt-4 rounded-2xl bg-cream-deep px-4 py-3 text-sm leading-6 text-espresso-soft">
        Sample pricing is for demonstration only and is pending owner
        confirmation. Menu names are bilingual English / Portuguese for this
        concept.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <article
            key={item.id}
            className="card-shadow overflow-hidden rounded-3xl bg-white"
          >
            <div className="relative h-44">
              <SiteImage
                src={item.image}
                alt={item.imageAlt}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif text-2xl leading-tight">{item.nameEn}</h3>
                  <p className="text-sm font-medium text-leaf">{item.namePt}</p>
                </div>
                <p className="rounded-full bg-amber/15 px-3 py-1 text-sm font-semibold text-espresso">
                  {item.price}
                </p>
              </div>
              <p className="mt-3 text-sm leading-6 text-espresso-soft">
                {item.descriptionEn}
              </p>
              <p className="mt-1 text-sm leading-6 text-espresso/70">
                {item.descriptionPt}
              </p>
            </div>
          </article>
        ))}
      </div>

      {items.length === 0 ? (
        <p className="mt-6 rounded-2xl bg-white px-4 py-6 text-center text-sm">
          No sample items match that search. Try another category or keyword.
        </p>
      ) : null}
    </div>
  );
}
