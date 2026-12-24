import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageBanner } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send an enquiry about a car rental in Lahore. It opens in WhatsApp.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us">Tell us about your trip. Your message opens in WhatsApp, ready to send.</PageBanner>
      <section className="container-page grid gap-10 py-14 lg:grid-cols-[minmax(0,1fr)_320px]">
        <ContactForm />
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-extrabold">What happens next</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-6 text-lg">
              <li>Your message opens in WhatsApp and you press send.</li>
              <li>We reply with availability and the rate.</li>
              <li>You confirm the car and pickup time.</li>
            </ol>
          </div>
          {(site.phone || site.address) && (
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold">Reach us</h2>
              {site.phone && <p>Phone: <a href={`tel:${site.phone}`} className="font-bold text-brand underline">{site.phone}</a></p>}
              {site.address && <p>Address: {site.address}</p>}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
