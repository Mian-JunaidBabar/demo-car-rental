import type { Metadata } from "next";
import { PricingTable } from "@/components/pricing-table";
import { PageBanner } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Rental Rates",
  description: "Hourly and out-of-city rental rates for every car in our Lahore fleet.",
};

export default function PricingPage() {
  return (
    <>
      <PageBanner title="Our Rental Rates">Clear car rental prices in Lahore for hourly and out-of-city trips. Daily rates in Lahore are confirmed on WhatsApp.</PageBanner>
      <PricingTable />
    </>
  );
}
