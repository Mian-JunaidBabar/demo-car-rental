import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageBanner } from "@/components/ui";
import { brands, cars } from "@/lib/cars";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Car rental in Lahore for hourly, daily and out-of-city trips.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner title={`About ${site.name}`}>Simple car rental for Lahore and beyond.</PageBanner>
      <section className="container-page grid items-center gap-10 py-14 lg:grid-cols-2">
        <div className="max-w-prose space-y-4 text-lg">
          <p>{site.name} rents cars for hourly use in Lahore and for per-day trips out of the city.</p>
          <p>Our fleet has {cars.length} cars from {brands.length} brands, from a compact hatchback to a luxury sedan and a seven-seater for families. Every car can be booked with a driver or as self-drive.</p>
          <p>Send us your dates and trip details on WhatsApp and we will confirm availability and the final rate.</p>
          <p><Link href="/cars" className="btn btn-primary">View our cars</Link></p>
        </div>
        <Image src="/cars/honda-city-main.webp" alt="White Honda City in front of Badshahi Mosque" width={1338} height={864} sizes="(min-width:1024px) 50vw, 100vw" className="h-auto w-full rounded-card" />
      </section>
    </>
  );
}
