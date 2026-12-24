import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingForm } from "@/components/booking-form";
import { Icon, type IconName } from "@/components/icon";
import { Breadcrumb, BrandLogo, CarMini } from "@/components/ui";
import { cars, formatPKR, getBrand, getCar, hondaCityGallery, otherCars } from "@/lib/cars";

type Props = { params: Promise<{ brand: string; slug: string }> };

export function generateStaticParams() {
  return cars.map((c) => ({ brand: c.brand, slug: c.slug }));
}

async function resolve(params: Props["params"]) {
  const { brand, slug } = await params;
  const car = getCar(slug);
  const b = getBrand(brand);
  if (!car || !b || car.brand !== b.slug) return null;
  return { car, brand: b };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  return {
    title: `${r.car.name} Rental in Lahore`,
    description: `${r.car.description} Hourly from ${formatPKR(r.car.hourly)}.`,
  };
}

export default async function CarPage({ params }: Props) {
  const r = await resolve(params);
  if (!r) notFound();
  const { car, brand } = r;
  const others = otherCars(car);
  const isCity = car.slug === "honda-city";
  const specs: { icon: IconName; label: string }[] = [
    { icon: "user", label: `${car.seats} Seats` },
    { icon: "gear", label: car.transmission },
    { icon: "fuel", label: car.fuel },
    { icon: "snowflake", label: "AC" },
  ];

  return (
    <>
      <Breadcrumb items={[{ label: `${brand.name} Cars`, href: `/cars/${brand.slug}` }, { label: car.name }]} />
      <div className="container-page grid gap-6 pb-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-8 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_320px]">
        <div className="lg:col-start-1 lg:row-start-1 xl:row-span-2">
          {isCity ? (
            <>
              <Image src="/cars/honda-city-main.webp" alt="White Honda City in front of Badshahi Mosque" width={1338} height={864} sizes="(min-width:1024px) 45vw, 100vw" loading="eager" fetchPriority="high" className="h-auto w-full rounded-card" />
              <ul className="mt-3 grid grid-cols-4 gap-3">
                {hondaCityGallery.map((g) => (
                  <li key={g.src}><Image src={g.src} alt={g.alt} width={360} height={240} sizes="12vw" className="h-auto w-full rounded-control" /></li>
                ))}
              </ul>
            </>
          ) : (
            <div className="flex aspect-[3/2] items-center justify-center rounded-card bg-tint p-6">
              <Image src={`/cars/${car.slug}.webp`} alt={car.name} width={720} height={360} sizes="(min-width:1024px) 45vw, 100vw" loading="eager" fetchPriority="high" className="h-auto w-full mix-blend-multiply" />
            </div>
          )}
        </div>

        <div className="lg:col-start-1 lg:row-start-2 xl:col-start-2 xl:row-start-1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="h1-detail">{car.name}</h1>
              <p className="mt-3"><span className="pill">{car.category}</span></p>
            </div>
            <BrandLogo brand={brand} height={56} />
          </div>
          <p className="mt-4 text-muted">{car.description}</p>
          <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-4">
            {specs.map((s) => (
              <li key={s.label} className="flex flex-col items-center gap-1 rounded-control border border-line bg-white p-2 text-center text-sm">
                <Icon name={s.icon} size={24} />
                {s.label}
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            <div className="flex gap-3 rounded-card bg-tint p-4">
              <Icon name="clock" size={24} className="shrink-0 text-brand" />
              <div>
                <p className="whitespace-nowrap font-bold">Hourly Rental</p>
                <p className="text-sm text-muted">(In Lahore)</p>
                <p className="mt-2 whitespace-nowrap"><span className="price text-2xl">{formatPKR(car.hourly)}</span> <span className="font-bold text-brand">/ hour</span></p>
              </div>
            </div>
            <div className="flex gap-3 rounded-card bg-tint p-4">
              <Icon name="road" size={24} className="shrink-0 text-brand" />
              <div>
                <p className="whitespace-nowrap font-bold">Out of City Rental</p>
                <p className="text-sm text-muted">(Per Day)</p>
                <p className="mt-2 whitespace-nowrap"><span className="price text-2xl">{formatPKR(car.outOfCity)}</span> <span className="font-bold text-brand">/ day</span></p>
              </div>
            </div>
          </div>
        </div>

        <section id="book" aria-labelledby="book-title" className="scroll-mt-28 self-start overflow-hidden rounded-card border border-line bg-white shadow-card lg:sticky lg:top-24 lg:col-start-2 lg:row-span-3 lg:row-start-1 xl:col-start-3 xl:row-span-2">
          <h2 id="book-title" className="on-dark flex items-center gap-3 bg-forest px-5 py-4 text-2xl font-extrabold text-white">
            <Icon name="calendar" size={28} className="text-lime" />
            Book This Car
          </h2>
          <BookingForm car={car} />
        </section>

        <section aria-labelledby="features-title" className="lg:col-start-1 lg:row-start-3 xl:col-start-2 xl:row-start-2">
          <h2 id="features-title" className="text-2xl font-extrabold">Key Features</h2>
          <ul className="mt-3 space-y-2">
            {car.features.map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-white"><Icon name="check" size={16} /></span>
                {f}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="others-title" className="container-page pb-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="others-title" className="text-2xl font-extrabold">{others.title}</h2>
          <Link href={others.href} className="inline-flex min-h-11 items-center gap-1 font-bold text-brand hover:text-brand-hover">{others.linkLabel}<Icon name="arrow-right" size={20} /></Link>
        </div>
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {others.list.map((c) => <li key={c.slug} className="flex"><div className="flex w-full flex-col [&>a]:flex-1"><CarMini car={c} /></div></li>)}
        </ul>
      </section>
    </>
  );
}
