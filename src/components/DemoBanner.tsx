import { DEMO_BANNER } from "@/lib/site";

export function DemoBanner() {
  return (
    <div className="bg-espresso px-3 py-2 text-center text-xs leading-5 text-cream md:px-4 md:py-3 md:text-sm md:leading-6">
      <p className="mx-auto max-w-5xl font-medium tracking-wide">
        <span className="mr-2 inline-flex rounded-full bg-amber px-2.5 py-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-espresso">
          Demo
        </span>
        {DEMO_BANNER}
      </p>
    </div>
  );
}
