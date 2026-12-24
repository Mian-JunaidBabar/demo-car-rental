import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { CarMini, WhatsAppButton } from "@/components/ui";
import { brands, carsOfBrand, getCar, modelName } from "@/lib/cars";

export const metadata: Metadata = {
  title: { absolute: "Rent a Car in Lahore | Lahore Car Rental" },
  description: "Hourly, daily and out-of-city car rentals in Lahore. Self-drive or with driver.",
};

const popular = ["honda-city", "toyota-corolla", "honda-br-v", "suzuki-alto"].map((s) => getCar(s)!);

export default function HomePage() {
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-night text-white">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[62%] xl:block" aria-hidden="true">
          <Image src="/hero.webp" alt="" fill sizes="800px" loading="eager" fetchPriority="high" className="object-cover object-right" />
          <div className="absolute inset-0 fade-left" />
        </div>
        <div className="container-page relative py-12 xl:min-h-[28rem] xl:py-20">
          <div className="max-w-xl">
            <h1 className="h1">Rent a Car in Lahore</h1>
            <p className="mt-3 text-2xl font-medium sm:text-3xl">Hourly, Daily &amp; Out-of-City Rentals</p>
            <p className="mt-4 text-lg text-white/90 xl:max-w-md">
              Choose from top brands and a wide range of cars for city rides in Lahore or out-of-city travel across Pakistan.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/cars" className="btn btn-lime"><Icon name="calendar" size={20} />Book a Car Now</Link>
              <a href="#brands" className="btn btn-outline-dark">Browse Categories<Icon name="arrow-right" size={20} /></a>
            </div>
          </div>
        </div>
        <div className="relative xl:hidden">
          <Image src="/hero.webp" alt="White Honda City in front of Badshahi Mosque at sunset" width={1582} height={786} sizes="100vw" loading="eager" fetchPriority="high" className="h-auto max-h-[420px] w-full object-cover object-[center_70%]" />
        </div>
      </section>

      <section id="brands" className="container-page scroll-mt-28 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="h2">Browse by Car Brand</h2>
          <p className="mt-3 text-lg text-muted">Explore our fleet by brand and choose the right car for your trip.</p>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {brands.map((b) => {
            const list = carsOfBrand(b.slug);
            const single = list.length === 1;
            const pic = single ? { src: `/cars/${list[0].slug}.webp`, w: 720, h: 360 } : { src: b.image, w: b.slug === "honda" ? 724 : 676, h: 268 };
            return (
              <li key={b.slug} className="flex flex-col items-center rounded-card border border-line bg-gradient-to-b from-tint to-white p-5 text-center shadow-card">
                <Image src={b.logo.src} alt={`${b.name} logo`} width={Math.round(b.logo.w * 64 / b.logo.h)} height={64} className="mix-blend-multiply" />
                <h3 className="mt-2 text-2xl font-extrabold">{b.name} Cars</h3>
                <p className="mt-1 text-muted">{list.map((c) => modelName(c, b.name)).join(", ")}</p>
                <div className="my-4 flex h-40 w-full items-center justify-center">
                  <Image src={pic.src} alt="" width={pic.w} height={pic.h} sizes="(min-width:1024px) 280px, 90vw" className="h-full w-auto max-w-full object-contain mix-blend-multiply" />
                </div>
                <Link href={`/cars/${b.slug}`} className="btn btn-outline mt-auto w-full">
                  View {b.name} Cars
                  <Icon name="arrow-right" size={20} />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="container-page pb-16" aria-labelledby="popular-title">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="popular-title" className="h2">Popular cars</h2>
          <Link href="/cars" className="inline-flex min-h-11 items-center gap-1 font-bold text-brand hover:text-brand-hover">View all cars<Icon name="arrow-right" size={20} /></Link>
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {popular.map((c) => <li key={c.slug} className="flex"><div className="flex w-full flex-col [&>a]:flex-1"><CarMini car={c} /></div></li>)}
        </ul>
      </section>

      <section className="on-dark bg-forest text-white">
        <div className="container-page flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="h2">Need a car today?</h2>
            <p className="mt-3 text-lg text-white/90">Send us a message on WhatsApp with your dates and trip, and we will reply with availability.</p>
          </div>
          <WhatsAppButton message="Hello, I need a car today. Is one available?">Message us on WhatsApp</WhatsAppButton>
        </div>
      </section>
    </>
  );
}
