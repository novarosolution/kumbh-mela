import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section text-center">
      <h1 className="text-4xl font-bold text-[var(--maroon)]">Page not found</h1>
      <p className="mt-3 text-[var(--muted)]">This link is not available. Go back to the home page.</p>
      <Link href="/" className="btn-primary mt-6">
        Home
      </Link>
    </section>
  );
}
