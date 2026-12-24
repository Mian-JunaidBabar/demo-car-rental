import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page py-24 text-center">
      <h1 className="h1">Page not found</h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-muted">We could not find that page. You can browse our cars instead.</p>
      <Link href="/cars" className="btn btn-primary mt-8">Browse cars</Link>
    </section>
  );
}
