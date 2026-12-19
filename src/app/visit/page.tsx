import type { Metadata } from "next";
import { HoursCard } from "@/components/HoursCard";
import { MapEmbed } from "@/components/MapEmbed";
import { mapsDirectionsUrl, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit Us / Hours",
  description:
    "Visit Gostoso Bakery at 5472 International Dr, Orlando, FL 32819. Call (407) 447-8946 for directions and hours confirmation.",
};

export default function VisitPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">
        Visit us / hours
      </p>
      <h1 className="mt-2 font-serif text-4xl md:text-5xl">
        Find the bakery on International Drive
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-espresso-soft">
        Address, phone, and social links below are verified public facts. Hours
        are demonstration placeholders pending owner confirmation.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="card-shadow rounded-3xl bg-white p-6">
          <h2 className="font-serif text-3xl">{SITE.name}</h2>
          <p className="mt-3 text-base leading-7">
            {SITE.addressLine}
            <br />
            {SITE.cityStateZip}
          </p>
          <a
            href={`tel:${SITE.phoneTel}`}
            className="tap-target mt-4 inline-flex items-center text-lg font-semibold text-leaf underline"
          >
            {SITE.phoneDisplay}
          </a>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={mapsDirectionsUrl()}
              target="_blank"
              rel="noreferrer"
              className="tap-target inline-flex items-center justify-center rounded-full bg-amber px-5 text-sm font-semibold text-espresso"
            >
              Get Directions
            </a>
            <a
              href={`tel:${SITE.phoneTel}`}
              className="tap-target inline-flex items-center justify-center rounded-full bg-espresso px-5 text-sm font-semibold text-cream"
            >
              Call the bakery
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
            <a className="tap-target inline-flex items-center underline" href={SITE.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a className="tap-target inline-flex items-center underline" href={SITE.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </section>
        <HoursCard />
      </div>

      <div className="mt-8">
        <MapEmbed />
      </div>
    </div>
  );
}
