import type { Metadata } from "next";
import Link from "next/link";
import { SiteImage } from "@/components/SiteImage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Demonstration brand story for Gostoso Bakery, a Brazilian bakery and café on International Drive in Orlando, FL.",
};

const pillars = [
  {
    title: "Daily bakery craft",
    copy: "Cheese bread, Brazilian rolls, and pastry-case favorites presented as freshly baked, everyday staples.",
  },
  {
    title: "Café hospitality",
    copy: "Breakfast, brunch, and espresso drinks for a quick International Drive stop or a slower table.",
  },
  {
    title: "Celebration baking",
    copy: "Custom wedding cakes, birthday cakes, and party trays handled through a clear inquiry path.",
  },
  {
    title: "Bilingual welcome",
    copy: "English and Portuguese menu language so Brazilian guests and Orlando visitors can browse with ease.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">
        About us
      </p>
      <h1 className="mt-2 max-w-3xl font-serif text-4xl md:text-5xl">
        A warm Brazilian bakery and café story for International Drive
      </h1>
      <p className="mt-4 max-w-3xl rounded-2xl bg-cream-deep px-4 py-3 text-sm leading-6">
        Demonstration copy ready for owner personalization. This page does not
        speak for the owner and does not invent a founder biography.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="relative min-h-80 overflow-hidden rounded-3xl">
          <SiteImage
            src="/images/london-bakery.webp"
            alt="Stock photo of a café pastry window"
            sizes="(max-width: 768px) 100vw, 50vw"
            preload
          />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-base leading-7 text-espresso-soft">
            {SITE.name} is presented here as a Brazilian bakery and café at{" "}
            {SITE.address}. The public presence already points guests toward
            fresh breads, pão de queijo, savory and sweet pastries, coffee, and
            custom cakes. This concept gives that hospitality a mobile-first home
            with a readable menu, visit details, and inquiry forms.
          </p>
          <p className="mt-4 text-base leading-7 text-espresso-soft">
            International Drive guests often decide on a phone: where to eat,
            what to order, and how to get there. The demonstration site keeps
            those answers close — call, directions, menu, and cake inquiries —
            while leaving final voice, photography, and hours to the bakery.
          </p>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="font-serif text-3xl">Craft pillars</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="card-shadow rounded-3xl bg-white p-6">
              <h3 className="font-serif text-2xl">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-6 text-espresso-soft">{pillar.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-3xl bg-espresso px-6 py-8 text-cream">
        <h2 className="font-serif text-3xl">International Drive hospitality</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-cream/85">
          The bakery sits on International Drive, a corridor of visitors, hotel
          stays, and local routines. A clear address, clickable phone number,
          and one-tap directions help both first-time guests and regulars.
        </p>
        <Link
          href="/visit"
          className="tap-target mt-6 inline-flex items-center rounded-full bg-amber px-5 text-sm font-semibold text-espresso"
        >
          Plan a visit
        </Link>
      </section>
    </div>
  );
}
