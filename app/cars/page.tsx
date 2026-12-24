import type { Metadata } from "next";
import { CarListing } from "@/components/car-listing";
import { Breadcrumb, PageBanner } from "@/components/ui";

export const metadata: Metadata = {
  title: "Cars for Rent in Lahore",
  description: "Browse every car in our Lahore fleet. Filter by brand, rental type and seats.",
};

export default function CarsPage() {
  return (
    <>
      <PageBanner title="Cars for Rent in Lahore">Rent on an hourly, daily or out-of-city basis. Filter by brand, rental type and seats.</PageBanner>
      <Breadcrumb items={[{ label: "All Cars" }]} />
      <CarListing title="All Cars" />
    </>
  );
}
