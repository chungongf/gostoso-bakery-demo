import { DEMO_HOURS } from "@/lib/site";

export function HoursCard() {
  return (
    <section className="card-shadow rounded-3xl bg-white p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">
        Hours
      </p>
      <h2 className="mt-2 font-serif text-3xl">Sample hours</h2>
      <p className="mt-2 text-sm leading-6 text-espresso-soft">
        Demo placeholder pending owner confirmation. Please call the bakery to
        confirm today&apos;s hours before visiting.
      </p>
      <ul className="mt-5 divide-y divide-espresso/10">
        {DEMO_HOURS.map((row) => (
          <li
            key={row.day}
            className="flex items-center justify-between gap-4 py-3 text-sm"
          >
            <span className="font-medium">{row.day}</span>
            <span>{row.hours}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
