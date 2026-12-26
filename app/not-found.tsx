import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "This page could not be found. Return to Wildan Silki’s portfolio.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="not-found-page page-width">
      <p className="section-label">404 / Page not found</p>
      <h1>
        A different
        <br />
        kind of detour.
      </h1>
      <p>This page may have moved, or the address may be incorrect.</p>
      <div>
        <Link href="/" className="text-link">
          Back to the portfolio
        </Link>
        <Link href="/blog" className="text-link">
          Read the journal
        </Link>
      </div>
    </section>
  );
}
