"use client";

import { useState } from "react";
import { Icon } from "./icon";
import { whatsappLink } from "@/lib/site";

export function ContactForm() {
  const [url, setUrl] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = [`Hello, my name is ${String(f.get("name"))}.`, `Trip dates or details: ${String(f.get("trip"))}`, String(f.get("message"))].filter(Boolean).join("\n");
    const link = whatsappLink(msg);
    window.open(link, "_blank", "noopener,noreferrer");
    setUrl(link);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-card border border-line bg-white p-6 shadow-card">
      <div>
        <label htmlFor="name" className="mb-1 block font-bold">Name <span aria-hidden="true" className="text-brand">*</span></label>
        <input id="name" name="name" required autoComplete="name" className="control" />
      </div>
      <div>
        <label htmlFor="trip" className="mb-1 block font-bold">Trip dates or details <span aria-hidden="true" className="text-brand">*</span></label>
        <input id="trip" name="trip" required placeholder="For example, Friday to Sunday, Lahore to Islamabad" className="control" />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block font-bold">Message</label>
        <textarea id="message" name="message" rows={4} className="control" />
      </div>
      <button type="submit" className="btn btn-primary"><Icon name="whatsapp" size={20} />Send on WhatsApp</button>
      {url && (
        <p role="status" className="text-sm text-muted">
          WhatsApp should have opened in a new tab. Press send there to finish your message.{" "}
          <a href={url} target="_blank" rel="noopener noreferrer" className="font-bold text-brand underline">Open WhatsApp again</a>
        </p>
      )}
    </form>
  );
}
