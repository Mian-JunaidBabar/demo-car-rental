import Link from "next/link";
import { Logo } from "./logo";
import { brands } from "@/lib/cars";
import { site } from "@/lib/site";

const nav = [
  { href: "/", label: "Home" },
  { href: "/cars", label: "All cars" },
  { href: "/pricing", label: "Pricing" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const linkCls = "inline-flex min-h-11 items-center text-white/85 transition-colors duration-150 hover:text-lime";

export function Footer() {
  return (
    <footer className="on-dark bg-night text-white">
      <div className="container-page grid gap-10 py-10 md:grid-cols-[1fr_2fr]">
        <div>
          <Logo />
          {site.phone && <p className="mt-4"><a href={`tel:${site.phone}`} className={linkCls}>{site.phone}</a></p>}
          {site.address && <p className="mt-2 text-white/85">{site.address}</p>}
        </div>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-[2fr_1fr]">
        <nav aria-label="Footer">
          <h2 className="text-lg font-bold">Explore</h2>
          <ul className="mt-2 md:grid md:grid-cols-2 md:gap-x-6">
            {nav.map((l) => (
              <li key={l.href}><Link href={l.href} className={linkCls}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Car brands">
          <h2 className="text-lg font-bold">Car brands</h2>
          <ul className="mt-2">
            {brands.map((b) => (
              <li key={b.slug}><Link href={`/cars/${b.slug}`} className={linkCls}>{b.name} cars</Link></li>
            ))}
          </ul>
        </nav>
        </div>
      </div>
    </footer>
  );
}
