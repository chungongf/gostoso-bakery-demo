import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-leaf">
        Page not found
      </p>
      <h1 className="mt-3 font-serif text-4xl">This demonstration page is missing</h1>
      <p className="mt-4 text-espresso-soft">
        Return home to continue browsing the bakery concept.
      </p>
      <Link
        href="/"
        className="tap-target mt-6 inline-flex items-center rounded-full bg-amber px-5 text-sm font-semibold text-espresso"
      >
        Back to home
      </Link>
    </div>
  );
}
