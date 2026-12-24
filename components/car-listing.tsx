"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "./icon";
import { brands, byPopularity, carUrl, cars, carsOfBrand, formatPKR, type Car } from "@/lib/cars";
import { whatsappLink } from "@/lib/site";

type Rental = "hourly" | "daily" | "outcity";
type SeatBand = "4-5" | "6-7";
type Sort = "popular" | "low" | "high";

const rentals: { id: Rental; label: string }[] = [
  { id: "hourly", label: "Hourly" },
  { id: "daily", label: "Daily" },
  { id: "outcity", label: "Out of City" },
];
const seatBands: { id: SeatBand; label: string }[] = [
  { id: "4-5", label: "4 to 5 Seats" },
  { id: "6-7", label: "6 to 7 Seats" },
];

function toggle<T>(list: T[], v: T): T[] {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

type Filters = { brand: string[]; rental: Rental[]; seats: SeatBand[] };

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5 border-t border-line pt-5 first:mt-0 first:border-0 first:pt-0">
      <fieldset>
        <legend className="mb-2 p-0 text-lg font-extrabold">{title}</legend>
        <div className="flex flex-col">{children}</div>
      </fieldset>
    </div>
  );
}

function Check({ id, label, checked, onChange }: { id: string; label: string; checked: boolean; onChange: () => void }) {
  return (
    <label htmlFor={id} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-control px-2 transition-colors duration-150 hover:bg-tint has-[:checked]:bg-tint">
      <input id={id} type="checkbox" checked={checked} onChange={onChange} className="size-5 accent-brand" />
      {label}
    </label>
  );
}

function FilterPanel({ prefix, f, setF, reset }: { prefix: string; f: Filters; setF: (f: Filters) => void; reset: () => void }) {
  return (
    <div>
      <Group title="Car Brand">
        {brands.map((b) => (
          <Check key={b.slug} id={`${prefix}-b-${b.slug}`} label={`${b.name} (${carsOfBrand(b.slug).length})`} checked={f.brand.includes(b.slug)} onChange={() => setF({ ...f, brand: toggle(f.brand, b.slug) })} />
        ))}
      </Group>
      <Group title="Rental Type">
        {rentals.map((r) => (
          <Check key={r.id} id={`${prefix}-r-${r.id}`} label={r.label} checked={f.rental.includes(r.id)} onChange={() => setF({ ...f, rental: toggle(f.rental, r.id) })} />
        ))}
      </Group>
      <Group title="Seats">
        {seatBands.map((s) => (
          <Check key={s.id} id={`${prefix}-s-${s.id}`} label={s.label} checked={f.seats.includes(s.id)} onChange={() => setF({ ...f, seats: toggle(f.seats, s.id) })} />
        ))}
      </Group>
      <button type="button" onClick={reset} className="btn btn-outline mt-2 w-full">
        <Icon name="refresh" size={20} />
        Reset Filters
      </button>
    </div>
  );
}

function CarRow({ car, rental }: { car: Car; rental: Rental[] }) {
  const show = rental.length ? rental : (["hourly", "outcity"] as Rental[]);
  return (
    <article className="grid gap-4 rounded-card border border-line bg-white p-4 shadow-card xl:grid-cols-[200px_1fr_auto] xl:items-center">
      <div className="relative">
        <Image src={`/cars/${car.slug}.webp`} alt={car.name} width={720} height={360} sizes="200px" className="mx-auto h-auto w-full max-w-72 mix-blend-multiply" />
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="text-2xl font-extrabold">{car.name}</h3>
          {car.popular && (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand px-3 py-0.5 text-sm font-bold text-white">
              <Icon name="star" size={16} />
              Popular
            </span>
          )}
        </div>
        <p className="text-muted">{car.tags.join(" · ")}</p>
        <ul className="mt-3 grid max-w-sm grid-cols-4 gap-2 text-sm">
          {([["user", `${car.seats} Seats`], ["gear", car.transmission], ["fuel", car.fuel], ["snowflake", "AC"]] as const).map(([icon, label]) => (
            <li key={label} className="flex flex-col items-center gap-1 text-center"><Icon name={icon} size={24} className="text-muted" />{label}</li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-end xl:gap-6">
        <dl className="grid grid-cols-2 gap-3 xl:grid-cols-1 xl:border-l xl:border-line xl:pl-6">
          {show.includes("hourly") && (
            <div><dt className="text-sm text-muted">Hourly (Lahore)</dt><dd className="price whitespace-nowrap text-xl">{formatPKR(car.hourly)}</dd></div>
          )}
          {show.includes("daily") && (
            <div>
              <dt className="text-sm text-muted">Daily (Lahore)</dt>
              <dd><a href={whatsappLink(`Hello, what is the daily rate in Lahore for the ${car.name}?`)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-bold text-brand underline">Ask on WhatsApp</a></dd>
            </div>
          )}
          {show.includes("outcity") && (
            <div><dt className="text-sm text-muted">Out of City (Per Day)</dt><dd className="price whitespace-nowrap text-xl">{formatPKR(car.outOfCity)}</dd></div>
          )}
        </dl>
        <Link href={`${carUrl(car)}#book`} className="btn btn-primary">
          Book Now
          <Icon name="arrow-right" size={20} />
        </Link>
      </div>
    </article>
  );
}

export function CarListing({ initialBrand, title }: { initialBrand?: string; title: string }) {
  const initial: Filters = { brand: initialBrand ? [initialBrand] : [], rental: [], seats: [] };
  const [f, setF] = useState<Filters>(initial);
  const [sort, setSort] = useState<Sort>("popular");

  const list = cars
    .filter((c) => !f.brand.length || f.brand.includes(c.brand))
    .filter((c) => !f.seats.length || f.seats.some((s) => (s === "4-5" ? c.seats <= 5 : c.seats >= 6)))
    .sort((a, b) => (sort === "low" ? a.hourly - b.hourly : sort === "high" ? b.hourly - a.hourly : byPopularity(a, b)));

  const reset = () => { setF(initial); setSort("popular"); };

  return (
    <div className="container-page grid gap-6 pb-16 xl:grid-cols-[280px_1fr] xl:gap-8">
      <aside aria-label="Filters">
        <details className="rounded-card border border-line bg-white shadow-card xl:hidden">
          <summary className="flex min-h-12 cursor-pointer items-center justify-between px-4 font-bold">
            Filters
            <Icon name="chevron-down" size={20} />
          </summary>
          <div className="border-t border-line p-4"><FilterPanel prefix="m" f={f} setF={setF} reset={reset} /></div>
        </details>
        <div className="hidden rounded-card border border-line bg-white p-5 shadow-card xl:block">
          <FilterPanel prefix="d" f={f} setF={setF} reset={reset} />
        </div>
      </aside>

      <section aria-labelledby="results-title">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="results-title" className="h2">{title}</h2>
            <p role="status" aria-live="polite" className="text-muted">{list.length} {list.length === 1 ? "car" : "cars"} found</p>
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="sort" className="font-bold">Sort by:</label>
            <select id="sort" className="control w-auto" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="popular">Most Popular</option>
              <option value="low">Price low to high</option>
              <option value="high">Price high to low</option>
            </select>
          </div>
        </div>
        {list.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-1">
            {list.map((c) => <CarRow key={c.slug} car={c} rental={f.rental} />)}
          </div>
        ) : (
          <div className="rounded-card border border-line bg-white p-8 text-center shadow-card">
            <p className="text-xl font-extrabold">No cars match these filters</p>
            <p className="mt-1 text-muted">Try removing a filter to see more cars.</p>
            <button type="button" onClick={reset} className="btn btn-primary mt-4">
              <Icon name="refresh" size={20} />
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
