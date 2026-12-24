import type { Metadata } from "next";
import { PageBanner, WhatsAppButton } from "@/components/ui";
import { cars, formatPKR, minHourly, minOutOfCity } from "@/lib/cars";

export const metadata: Metadata = {
  title: "Services",
  description: "Hourly rental in Lahore, daily rental, out-of-city travel, with driver or self-drive.",
};

const services = [
  { title: "Hourly rental in Lahore", text: `Rent a car by the hour for meetings, errands or a day around the city. Hourly rates start from ${formatPKR(minHourly)}.` },
  { title: "Daily rental", text: "Need a car for the whole day in Lahore? Message us on WhatsApp and we will confirm the daily rate for the car you want." },
  { title: "Out-of-city travel", text: `Plan a trip beyond Lahore with a per-day rate. Out-of-city rates start from ${formatPKR(minOutOfCity)} per day.` },
  { title: "With driver or self-drive", text: "Choose to drive yourself or have a driver take you. Pick the option when you book, and tell us if you are unsure." },
];

export default function ServicesPage() {
  return (
    <>
      <PageBanner title="Our Services">Four ways to rent from our fleet of {cars.length} cars.</PageBanner>
      <section className="container-page py-14">
        <ul className="grid gap-x-16 md:grid-cols-2">
          {services.map((s) => (
            <li key={s.title} className="border-t border-line py-8">
              <h2 className="text-2xl font-extrabold">{s.title}</h2>
              <p className="mt-2 max-w-prose text-muted">{s.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-6 border-t border-line pt-8">
          <WhatsAppButton message="Hello, I have a question about your rental services." className="btn btn-primary">Ask a question on WhatsApp</WhatsAppButton>
        </div>
      </section>
    </>
  );
}
