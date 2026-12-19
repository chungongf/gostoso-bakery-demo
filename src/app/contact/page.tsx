import type { Metadata } from "next";
import { HoursCard } from "@/components/HoursCard";
import { InquiryForm } from "@/components/InquiryForm";
import { MapEmbed } from "@/components/MapEmbed";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Gostoso Bakery at (407) 447-8946 or visit 5472 International Dr, Orlando, FL 32819. Demonstration inquiry form included.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">
        Contact
      </p>
      <h1 className="mt-2 font-serif text-4xl md:text-5xl">
        Call, visit, or send a short inquiry
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-espresso-soft">
        Use the verified phone number for the fastest bakery conversation. The
        form below is a demonstration inquiry path for this concept site.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="card-shadow rounded-3xl bg-white p-6">
          <h2 className="font-serif text-3xl">Bakery details</h2>
          <p className="mt-4 text-base leading-7">
            {SITE.address}
          </p>
          <a
            href={`tel:${SITE.phoneTel}`}
            className="tap-target mt-3 inline-flex items-center text-lg font-semibold text-leaf underline"
          >
            {SITE.phoneDisplay}
          </a>
          <div className="mt-6">
            <InquiryForm kind="contact" />
          </div>
        </section>
        <div className="grid gap-6">
          <HoursCard />
          <MapEmbed />
        </div>
      </div>
    </div>
  );
}
