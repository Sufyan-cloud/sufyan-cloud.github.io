import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-28 sm:px-6">
      <p className="text-sm font-medium text-lilac">404</p>
      <h1 className="mt-4 text-4xl font-semibold text-white">There&apos;s nothing at this address</h1>
      <p className="mt-4 text-lg">The link may be old, or there may be a typo in it.</p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-pink px-6 py-3 font-medium text-ink">
        Go to the home page
      </Link>
    </section>
  );
}
