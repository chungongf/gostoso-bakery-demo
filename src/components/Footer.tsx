import Link from "next/link";
import { DEMO_BANNER, NAV_LINKS, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-espresso/10 bg-espresso text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl">{SITE.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-cream/80">
            Brazilian bakery, café, and custom cakes on International Drive in
            Orlando. Contact details below are verified public facts used for
            this demonstration.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-amber">
            Visit
          </p>
          <p className="mt-3 text-sm leading-6">
            {SITE.address}
            <br />
            <a className="tap-target inline-flex items-center underline decoration-amber/70" href={`tel:${SITE.phoneTel}`}>
              {SITE.phoneDisplay}
            </a>
          </p>
          <p className="mt-3 flex flex-wrap gap-3 text-sm">
            <a className="tap-target inline-flex items-center underline" href={SITE.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a className="tap-target inline-flex items-center underline" href={SITE.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-amber">
            Explore
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link className="tap-target inline-flex items-center underline-offset-4 hover:underline" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 px-4 py-5 text-center text-sm leading-6 text-cream/85">
        <p className="mx-auto max-w-4xl font-medium">{DEMO_BANNER}</p>
        <p className="mx-auto mt-2 max-w-4xl text-cream/70">
          Sample prices, sample hours, demonstration copy, and royalty-free stock
          photography are placeholders pending owner confirmation. This concept
          does not impersonate the business owner.
        </p>
      </div>
    </footer>
  );
}
