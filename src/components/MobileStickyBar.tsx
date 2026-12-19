import Link from "next/link";
import { SITE } from "@/lib/site";

export function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-espresso/10 bg-cream/95 p-3 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <a
          href={`tel:${SITE.phoneTel}`}
          className="tap-target inline-flex items-center justify-center rounded-full bg-espresso px-3 text-sm font-semibold text-cream"
        >
          Call {SITE.phoneDisplay}
        </a>
        <Link
          href="/custom-cakes"
          className="tap-target inline-flex items-center justify-center rounded-full bg-amber px-3 text-center text-sm font-semibold text-espresso"
        >
          Custom Cake / Inquiry
        </Link>
      </div>
    </div>
  );
}
