"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-espresso/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link
          href="/"
          className="tap-target flex shrink-0 items-center gap-2 rounded-full pr-2"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-espresso font-serif text-lg text-amber">
            G
          </span>
          <span className="leading-tight">
            <span className="block whitespace-nowrap font-serif text-lg text-espresso">
              {SITE.name}
            </span>
            <span className="block whitespace-nowrap text-xs uppercase tracking-[0.16em] text-leaf">
              Orlando · I-Drive
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`tap-target inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-3 text-sm font-medium ${
                  active
                    ? "bg-espresso text-cream"
                    : "text-espresso hover:bg-cream-deep"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <a
            href={`tel:${SITE.phoneTel}`}
            className="tap-target inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-espresso/15 px-4 text-sm font-semibold text-espresso"
          >
            Call {SITE.phoneDisplay}
          </a>
          <Link
            href="/custom-cakes"
            className="tap-target inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-amber px-4 text-sm font-semibold text-espresso"
          >
            Custom Cake Inquiry
          </Link>
        </div>

        <button
          type="button"
          className="tap-target inline-flex items-center justify-center rounded-full border border-espresso/15 px-4 text-sm font-semibold xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-espresso/10 px-4 py-3 xl:hidden"
          aria-label="Mobile"
        >
          <ul className="grid gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="tap-target flex items-center rounded-2xl bg-cream-deep px-4 text-base font-medium"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
