import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CarListing } from "@/components/car-listing";
import { Breadcrumb, BrandLogo, PageBanner } from "@/components/ui";
import { brands, getBrand } from "@/lib/cars";

type Props = { params: Promise<{ brand: string }> };

export function generateStaticParams() {
  return brands.map((b) => ({ brand: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const brand = getBrand((await params).brand);
  if (!brand) return {};
  return {
    title: `${brand.name} Cars for Rent in Lahore`,
    description: `Rent ${brand.name} cars in Lahore on an hourly, daily or out-of-city basis.`,
  };
}

export default async function BrandPage({ params }: Props) {
  const brand = getBrand((await params).brand);
  if (!brand) notFound();
  return (
    <>
      <PageBanner
        title={`${brand.name} Cars for Rent in Lahore`}
        left={
          <div className="hidden shrink-0 rounded-card bg-white p-4 sm:block">
            <BrandLogo brand={brand} height={72} />
          </div>
        }
      >
        Rent {brand.name} cars on an hourly, daily or out-of-city basis.
      </PageBanner>
      <Breadcrumb items={[{ label: "Cars", href: "/cars" }, { label: `${brand.name} Cars` }]} />
      <CarListing initialBrand={brand.slug} title={`${brand.name} Cars`} />
    </>
  );
}
