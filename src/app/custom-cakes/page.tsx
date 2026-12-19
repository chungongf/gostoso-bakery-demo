import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
import { SiteImage } from "@/components/SiteImage";

export const metadata: Metadata = {
  title: "Custom Cakes & Catering",
  description:
    "Demonstration inquiry page for custom wedding cakes, birthday cakes, and party pastry trays at Gostoso Bakery in Orlando.",
};

const showcases = [
  {
    title: "Wedding cakes",
    copy: "Tiered cakes for ceremonies and receptions, with flavor, finish, and guest-count notes collected in the inquiry form.",
    image: "/images/wedding-unsplash.webp",
    alt: "Stock photo of a tiered wedding cake with roses",
  },
  {
    title: "Birthday cakes",
    copy: "Celebration cakes for family parties, with theme and serving details ready for owner follow-up.",
    image: "/images/birthday-cake.webp",
    alt: "Stock photo of a colorful birthday cake",
  },
  {
    title: "Party pastry trays",
    copy: "Salgados and sweets for offices, showers, and gatherings that need a shareable bakery tray.",
    image: "/images/coxinha.webp",
    alt: "Stock photo of Brazilian savory party pastries",
  },
];

export default function CustomCakesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">
        Custom cakes & catering
      </p>
      <h1 className="mt-2 max-w-3xl font-serif text-4xl md:text-5xl">
        Wedding cakes, birthday cakes, and party pastry trays
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-espresso-soft">
        Showcase photography is royalty-free stock for this demonstration. Cake
        styles, flavors, and catering minimums remain pending owner confirmation.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {showcases.map((item) => (
          <article key={item.title} className="card-shadow overflow-hidden rounded-3xl bg-white">
            <div className="relative h-56">
              <SiteImage src={item.image} alt={item.alt} sizes="(max-width: 768px) 100vw, 33vw" />
            </div>
            <div className="p-5">
              <h2 className="font-serif text-2xl">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-espresso-soft">{item.copy}</p>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="card-shadow rounded-3xl bg-white p-6">
          <h2 className="font-serif text-3xl">Custom Cake & Catering Inquiry Form</h2>
          <p className="mt-2 text-sm leading-6 text-espresso-soft">
            Tell the bakery what you need. This demonstration form validates on
            the page and on the server, then shows a confirmation state.
          </p>
          <div className="mt-6">
            <InquiryForm kind="custom-cake" />
          </div>
        </div>
        <aside className="rounded-3xl bg-espresso p-6 text-cream">
          <h2 className="font-serif text-3xl">What to include</h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-cream/85">
            <li>Event date and approximate guest count</li>
            <li>Occasion type, such as wedding, birthday, or office tray</li>
            <li>Flavor ideas, colors, and any theme notes</li>
            <li>A phone number and email for follow-up</li>
          </ul>
          <p className="mt-6 text-sm leading-6 text-cream/75">
            For same-day bakery questions, calling is the fastest path on this
            concept site.
          </p>
        </aside>
      </section>
    </div>
  );
}
