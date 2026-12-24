"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "./icon";
import { BrandLogo } from "./ui";
import { brands, cars, carUrl, formatPKR, getBrand } from "@/lib/cars";

const sorted = [...cars].sort((a, b) => a.hourly - b.hourly);

export function PricingTable() {
  const [brand, setBrand] = useState("all");
  const rows = sorted.filter((c) => brand === "all" || c.brand === brand);
  const tabs = [{ slug: "all", name: "All Cars" }, ...brands.map((b) => ({ slug: b.slug, name: b.name }))];

  return (
    <div className="container-page py-8 lg:py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by brand">
          {tabs.map((t) => (
            <button
              key={t.slug}
              type="button"
              aria-pressed={brand === t.slug}
              onClick={() => setBrand(t.slug)}
              className="btn border-line bg-white px-6 text-ink hover:bg-tint aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white"
            >
              {t.name}
            </button>
          ))}
        </div>
        <p className="inline-flex items-center gap-2 font-bold">
          <Icon name="pin" size={20} className="text-brand" />
          Pickup in Lahore
        </p>
      </div>

      <table className="hidden w-full border-separate border-spacing-y-3 text-left xl:table">
        <caption className="sr-only">Rental rates by car</caption>
        <thead className="[&_th]:bg-slate-head text-white">
          <tr>
            <th scope="col" className="rounded-l-card px-4 py-3">Car</th>
            <th scope="col" className="px-3 py-3">Category</th>
            <th scope="col" className="px-3 py-3">Seats</th>
            <th scope="col" className="px-3 py-3">Transmission</th>
            <th scope="col" className="px-3 py-3">Hourly (Lahore)</th>
            <th scope="col" className="px-3 py-3">Out of City (Per Day)</th>
            <th scope="col" className="rounded-r-card px-4 py-3"><span className="sr-only">Action</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((c) => {
            const b = getBrand(c.brand)!;
            const cell = "border-y border-line bg-white px-3 py-3 align-middle";
            return (
              <tr key={c.slug}>
                <th scope="row" className={`${cell} rounded-l-card text-left border-l px-4`}>
                  <div className="flex items-center gap-4">
                    <Image src={`/cars/${c.slug}.webp`} alt="" width={720} height={360} sizes="112px" className="h-auto w-28 mix-blend-multiply" />
                    <div>
                      <p className="text-lg font-extrabold">{c.name}</p>
                      <BrandLogo brand={b} height={32} />
                    </div>
                  </div>
                </th>
                <td className={cell}><span className="pill">{c.category}</span></td>
                <td className={cell}><div className="flex items-center gap-2"><Icon name="user" size={20} className="text-muted" />{c.seats}</div></td>
                <td className={cell}><div className="flex items-center gap-2"><Icon name="gear" size={20} className="text-muted" />{c.transmission}</div></td>
                <td className={cell}><span className="inline-block rounded-control bg-tint px-3 py-2"><span className="price text-lg">{formatPKR(c.hourly)}</span> <span className="text-sm text-muted">/ hour</span></span></td>
                <td className={cell}><span className="inline-block rounded-control bg-tint px-3 py-2"><span className="price text-lg">{formatPKR(c.outOfCity)}</span> <span className="text-sm text-muted">/ day</span></span></td>
                <td className={`${cell} rounded-r-card border-r px-4`}>
                  <Link href={`${carUrl(c)}#book`} className="btn btn-primary">Book Now<Icon name="arrow-right" size={20} /></Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <ul className="flex flex-col gap-4 xl:hidden">
        {rows.map((c) => {
          const b = getBrand(c.brand)!;
          return (
            <li key={c.slug} className="rounded-card border border-line bg-white p-4 shadow-card">
              <div className="flex items-center gap-4">
                <Image src={`/cars/${c.slug}.webp`} alt="" width={720} height={360} sizes="128px" className="h-auto w-32 shrink-0 mix-blend-multiply" />
                <div>
                  <h3 className="text-lg font-extrabold">{c.name}</h3>
                  <BrandLogo brand={b} height={32} />
                </div>
              </div>
              <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <span className="pill">{c.category}</span>
                <span className="inline-flex items-center gap-1"><Icon name="user" size={18} className="text-muted" />{c.seats} seats</span>
                <span className="inline-flex items-center gap-1"><Icon name="gear" size={18} className="text-muted" />{c.transmission}</span>
              </p>
              <dl className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-control bg-tint p-3"><dt className="text-sm text-muted">Hourly (Lahore)</dt><dd className="price">{formatPKR(c.hourly)} <span className="text-sm font-normal text-muted">/ hour</span></dd></div>
                <div className="rounded-control bg-tint p-3"><dt className="text-sm text-muted">Out of City</dt><dd className="price">{formatPKR(c.outOfCity)} <span className="text-sm font-normal text-muted">/ day</span></dd></div>
              </dl>
              <Link href={`${carUrl(c)}#book`} className="btn btn-primary mt-4 w-full">Book Now<Icon name="arrow-right" size={20} /></Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
