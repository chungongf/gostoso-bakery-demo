import { mapsEmbedUrl, SITE } from "@/lib/site";

export function MapEmbed() {
  return (
    <div className="overflow-hidden rounded-3xl border border-espresso/10 bg-cream-deep">
      <iframe
        title={`Map of ${SITE.name} at ${SITE.address}`}
        src={mapsEmbedUrl()}
        className="h-72 w-full md:h-96"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
