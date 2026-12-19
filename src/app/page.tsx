import Link from "next/link";
import { MenuExplorer } from "@/components/MenuExplorer";
import { SiteImage } from "@/components/SiteImage";
import { mapsDirectionsUrl, SITE } from "@/lib/site";

const offerings = [
  {
    title: "Brazilian Breads & Pão de Queijo",
    copy: "Warm cheese bread, crusty rolls, and bakery staples baked for breakfast, coffee, and takeout.",
    image: "/images/pao-basket.webp",
    alt: "Stock photo of pão de queijo in a basket",
    href: "/menu",
  },
  {
    title: "Breakfast, Brunch & Coffee Bar",
    copy: "Café plates, specialty coffee, and a welcoming stop for International Drive visitors and Orlando locals.",
    image: "/images/coffee-snacks.webp",
    alt: "Stock photo of coffee with Brazilian cheese bread",
    href: "/menu",
  },
  {
    title: "Custom Celebration & Wedding Cakes",
    copy: "Inquiry-ready cakes for weddings, birthdays, and gatherings, with flavor and theme notes collected up front.",
    image: "/images/wedding-unsplash.webp",
    alt: "Stock photo of a tiered wedding cake",
    href: "/custom-cakes",
  },
  {
    title: "Party Pastry Trays & Catering",
    copy: "Savory salgados and sweet trays for offices, family parties, and events around Orlando.",
    image: "/images/coxinha.webp",
    alt: "Stock photo of Brazilian savory pastries",
    href: "/custom-cakes",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[70vh] overflow-hidden md:min-h-[78vh]">
        <SiteImage
          src="/images/pao-display.webp"
          alt="Stock photo of freshly baked pão de queijo"
          sizes="100vw"
          preload
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/75 to-espresso/35" />
        <div className="relative mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-end px-4 pb-28 pt-10 text-cream md:min-h-[78vh] md:py-12">
          <p className="inline-flex w-fit rounded-full bg-amber px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
            {SITE.reviewsLabel}
          </p>
          <h1 className="mt-4 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            Authentic Brazilian Bakery, Fresh Breads & Custom Cakes on
            International Drive
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-cream/90 md:text-lg">
            Freshly baked pão de queijo, savory pastries, specialty coffee, and
            custom celebration cakes made daily in Orlando.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/menu"
              className="tap-target inline-flex items-center justify-center rounded-full bg-amber px-6 text-sm font-semibold text-espresso"
            >
              View Full Menu
            </Link>
            <Link
              href="/custom-cakes"
              className="tap-target inline-flex items-center justify-center rounded-full bg-cream px-6 text-sm font-semibold text-espresso"
            >
              Inquire About Custom Cakes
            </Link>
          </div>
          <a
            href={mapsDirectionsUrl()}
            target="_blank"
            rel="noreferrer"
            className="tap-target mt-4 inline-flex w-fit items-center text-sm font-semibold underline decoration-amber underline-offset-4"
          >
            Get directions to {SITE.addressLine}
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">
          Signature offerings
        </p>
        <h2 className="mt-2 font-serif text-4xl">A bakery counter built for I-Drive days</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {offerings.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="card-shadow overflow-hidden rounded-3xl bg-white"
            >
              <div className="relative h-52">
                <SiteImage src={item.image} alt={item.alt} sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <div className="p-5">
                <h3 className="font-serif text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-espresso-soft">{item.copy}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-cream-deep py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">
                Interactive menu preview
              </p>
              <h2 className="mt-2 font-serif text-4xl">Browse a few bakery favorites</h2>
            </div>
            <Link
              href="/menu"
              className="tap-target inline-flex items-center justify-center rounded-full bg-espresso px-5 text-sm font-semibold text-cream"
            >
              Open the full HTML menu
            </Link>
          </div>
          <div className="mt-8">
            <MenuExplorer compact />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-14 md:grid-cols-2">
        <div className="relative min-h-72 overflow-hidden rounded-3xl">
          <SiteImage
            src="/images/wedding-dessert.webp"
            alt="Stock photo of a celebration dessert table"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">
            Custom cakes & catering
          </p>
          <h2 className="mt-2 font-serif text-4xl">Plan a cake, tray, or celebration order</h2>
          <p className="mt-4 text-base leading-7 text-espresso-soft">
            Share the event date, guest count, occasion, and flavor notes. This
            demonstration form is designed to capture high-intent cake and
            catering inquiries without a PDF menu or a dead website.
          </p>
          <Link
            href="/custom-cakes"
            className="tap-target mt-6 inline-flex w-fit items-center rounded-full bg-amber px-6 text-sm font-semibold text-espresso"
          >
            Request a Custom Cake or Catering Quote
          </Link>
        </div>
      </section>

      <section className="bg-espresso py-12 text-cream">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber">
              Visit us on I-Drive
            </p>
            <h2 className="mt-2 font-serif text-3xl">{SITE.address}</h2>
            <p className="mt-2 text-sm text-cream/80">
              Dine-in, takeout, and catering conversations start with a call or a
              visit to International Drive.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${SITE.phoneTel}`}
              className="tap-target inline-flex items-center justify-center rounded-full bg-amber px-5 text-sm font-semibold text-espresso"
            >
              Call {SITE.phoneDisplay}
            </a>
            <a
              href={mapsDirectionsUrl()}
              target="_blank"
              rel="noreferrer"
              className="tap-target inline-flex items-center justify-center rounded-full bg-cream px-5 text-sm font-semibold text-espresso"
            >
              Get Directions to 5472 I-Drive
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
