import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icon";
import { carUrl, formatPKR, type Brand, type Car } from "@/lib/cars";
import { whatsappLink } from "@/lib/site";

export function BrandLogo({ brand, height = 24 }: { brand: Brand; height?: number }) {
  const width = Math.round((brand.logo.w * height) / brand.logo.h);
  return (
    <Image src={brand.logo.src} alt={`${brand.name} logo`} width={width} height={height} className="mix-blend-multiply" />
  );
}

export function WhatsAppButton({ message, className = "btn btn-lime", children }: { message: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={className}>
      <Icon name="whatsapp" size={20} />
      {children}
    </a>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="container-page py-4">
      <ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
        <li className="flex items-center gap-2">
          <Icon name="home" size={18} />
          <Link href="/" className="inline-flex min-h-8 items-center hover:text-brand">Home</Link>
        </li>
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-2">
            <Icon name="chevron-down" size={16} className="-rotate-90" />
            {it.href ? (
              <Link href={it.href} className="inline-flex min-h-8 items-center hover:text-brand">{it.label}</Link>
            ) : (
              <span aria-current={i === items.length - 1 ? "page" : undefined} className="font-bold text-ink">{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// Dark banner with the hero scene fading in from the right (desktop only).
export function PageBanner({ title, children, left }: { title: string; children?: React.ReactNode; left?: React.ReactNode }) {
  return (
    <section className="on-dark relative overflow-hidden bg-night text-white">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden aspect-[1582/786] h-full xl:block" aria-hidden="true">
        <Image src="/hero.webp" alt="" fill sizes="900px" className="object-contain" />
        <div className="absolute inset-0 fade-left" />
      </div>
      <div className="container-page relative flex items-center gap-8 py-10 xl:h-[280px] xl:py-0">
        {left}
        <div className={"max-w-xl"}>
          <h1 className="h1-banner">{title}</h1>
          {children && <div className="mt-3 text-lg text-white/90">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function CarMini({ car }: { car: Car }) {
  return (
    <Link
      href={carUrl(car)}
      className="group flex flex-col rounded-card border border-line bg-white p-4 shadow-card transition-colors duration-200 hover:border-brand"
    >
      <Image src={`/cars/${car.slug}.webp`} alt="" width={720} height={360} sizes="(min-width:1024px) 280px, (min-width:640px) 45vw, 90vw" className="mx-auto h-auto w-full max-w-64 mix-blend-multiply" />
      <div className="mt-2 flex items-center justify-between gap-3">
        <h3 className="text-lg font-extrabold">{car.name}</h3>
        <span aria-hidden="true" className="inline-flex size-11 shrink-0 items-center justify-center rounded-control border-2 border-brand text-brand transition-colors duration-200 group-hover:bg-tint">
          <Icon name="arrow-right" size={20} />
        </span>
      </div>
      <p className="mt-1 whitespace-nowrap text-sm">Hourly: <span className="price text-base">{formatPKR(car.hourly)}</span></p>
      <p className="whitespace-nowrap text-sm">Out of City: <span className="price text-base">{formatPKR(car.outOfCity)}</span> <span className="font-bold text-brand">/ day</span></p>
    </Link>
  );
}
