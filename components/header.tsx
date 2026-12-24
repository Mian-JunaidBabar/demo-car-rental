"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./icon";
import { Logo } from "./logo";
import { brands } from "@/lib/cars";
import { site, whatsappLink } from "@/lib/site";

const links = [
  { href: "/pricing", label: "Pricing" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const linkBase =
  "relative inline-flex min-h-11 items-center px-1 font-medium text-white transition-colors duration-150 hover:text-lime";
const activeLine =
  "after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:rounded-full after:bg-lime";

export function Header() {
  const pathname = usePathname();
  const [catOpen, setCatOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const catRef = useRef<HTMLDivElement>(null);
  const catBtn = useRef<HTMLButtonElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!catOpen && !menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (catOpen) catBtn.current?.focus();
      else menuBtn.current?.focus();
      setCatOpen(false);
      setMenuOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (catOpen && catRef.current && !catRef.current.contains(e.target as Node)) setCatOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [catOpen, menuOpen]);

  const close = () => {
    setCatOpen(false);
    setMenuOpen(false);
  };
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href);
  const catActive = pathname.startsWith("/cars");
  const cur = (href: string) => (isActive(href) ? ("page" as const) : undefined);

  return (
    <header className="on-dark sticky top-0 z-50 bg-night text-white">
      <div className="container-page flex min-h-20 items-center justify-between gap-6 py-2">
        <Link href="/" onClick={close} aria-label={`${site.name} home`} className="rounded-control">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
          <Link href="/" onClick={close} aria-current={cur("/")} className={`${linkBase} ${isActive("/") ? activeLine : ""}`}>
            Home
          </Link>
          <div ref={catRef} className="relative">
            <button
              ref={catBtn}
              type="button"
              aria-expanded={catOpen}
              aria-controls="categories-menu"
              onClick={() => setCatOpen((o) => !o)}
              className={`${linkBase} gap-1 ${catActive ? activeLine : ""}`}
            >
              Categories
              <Icon name="chevron-down" size={18} className={catOpen ? "rotate-180" : ""} />
            </button>
            {catOpen && (
              <ul id="categories-menu" className="absolute left-0 top-full mt-1 w-52 rounded-card bg-white p-2 text-ink shadow-lift">
                {brands.map((b) => (
                  <li key={b.slug}>
                    <Link href={`/cars/${b.slug}`} onClick={close} className="flex min-h-11 items-center rounded-control px-3 font-medium hover:bg-tint">
                      {b.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/cars" onClick={close} className="flex min-h-11 items-center rounded-control px-3 font-bold text-brand hover:bg-tint">
                    All cars
                  </Link>
                </li>
              </ul>
            )}
          </div>
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={close} aria-current={cur(l.href)} className={`${linkBase} ${isActive(l.href) ? activeLine : ""}`}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappLink("Hello, I would like to book a car.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-lime hidden sm:inline-flex"
          >
            <Icon name="whatsapp" size={20} />
            Book on WhatsApp
          </a>
          <button
            ref={menuBtn}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
            className="inline-flex size-11 items-center justify-center rounded-control border border-white/30 transition-colors duration-150 hover:bg-white/10 xl:hidden"
          >
            <Icon name={menuOpen ? "close" : "menu"} size={24} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="absolute inset-x-0 top-full max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-white/10 bg-night pb-5 xl:hidden">
          <ul className="container-page flex flex-col py-2">
            <li>
              <Link href="/" onClick={close} aria-current={cur("/")} className="flex min-h-12 items-center font-medium">Home</Link>
            </li>
            <li className="border-t border-white/10 py-2">
              <p className="min-h-11 content-center font-medium text-lime">Categories</p>
              <ul className="pl-4">
                {brands.map((b) => (
                  <li key={b.slug}>
                    <Link href={`/cars/${b.slug}`} onClick={close} className="flex min-h-11 items-center">{b.name}</Link>
                  </li>
                ))}
                <li>
                  <Link href="/cars" onClick={close} className="flex min-h-11 items-center font-bold">All cars</Link>
                </li>
              </ul>
            </li>
            {links.map((l) => (
              <li key={l.href} className="border-t border-white/10">
                <Link href={l.href} onClick={close} aria-current={cur(l.href)} className="flex min-h-12 items-center font-medium">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="container-page">
            <a href={whatsappLink("Hello, I would like to book a car.")} target="_blank" rel="noopener noreferrer" onClick={close} className="btn btn-lime w-full">
              <Icon name="whatsapp" size={20} />
              Book on WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
