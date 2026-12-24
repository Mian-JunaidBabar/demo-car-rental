"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icon";
import { formatPKR, type Car } from "@/lib/cars";
import { whatsappLink } from "@/lib/site";

type Mode = "hourly" | "daily" | "outcity";
const modeLabel: Record<Mode, string> = { hourly: "Hourly (Lahore)", daily: "Daily (Lahore)", outcity: "Out of City" };

function localDate() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function BookingForm({ car }: { car: Car }) {
  const [mode, setMode] = useState<Mode>("hourly");
  const [driver, setDriver] = useState("With driver");
  const [duration, setDuration] = useState(1);
  const [status, setStatus] = useState<{ url: string } | null>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  // Min date from the local calendar date (not UTC), set after mount.
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = localDate();
  }, []);

  const hourly = mode === "hourly";
  const max = hourly ? 12 : 14;
  const unit = hourly ? "Hour" : "Day";
  const total = mode === "hourly" ? car.hourly * duration : mode === "outcity" ? car.outOfCity * duration : null;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const date = String(f.get("date"));
    if (date < localDate()) {
      dateRef.current?.setCustomValidity("Please choose today or a later date.");
      dateRef.current?.reportValidity();
      return;
    }
    const lines = [
      `Hello, I would like to book the ${car.name}.`,
      `Rental type: ${modeLabel[mode]}`,
      `Driver: ${driver}`,
      `Pickup date: ${date}`,
      `Pickup time: ${String(f.get("time"))}`,
      `Duration: ${duration} ${unit.toLowerCase()}${duration > 1 ? "s" : ""}`,
      total !== null ? `Estimated total: ${formatPKR(total)}` : "Please confirm the daily rate.",
    ];
    const url = whatsappLink(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus({ url });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 p-5">
      <div>
        <label htmlFor="rt" className="mb-1 block font-bold">Rental Type <span aria-hidden="true" className="text-brand">*</span></label>
        <select id="rt" required className="control" value={mode} onChange={(e) => { setMode(e.target.value as Mode); setDuration(1); }}>
          {(Object.keys(modeLabel) as Mode[]).map((m) => <option key={m} value={m}>{modeLabel[m]}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="drv" className="mb-1 block font-bold">Driver <span aria-hidden="true" className="text-brand">*</span></label>
        <select id="drv" required className="control" value={driver} onChange={(e) => setDriver(e.target.value)}>
          <option>With driver</option>
          <option>Self-drive</option>
        </select>
      </div>
      <div>
        <label htmlFor="date" className="mb-1 block font-bold">Pickup Date <span aria-hidden="true" className="text-brand">*</span></label>
        <input ref={dateRef} id="date" name="date" type="date" required className="control" onChange={(e) => e.currentTarget.setCustomValidity("")} />
      </div>
      <div>
        <label htmlFor="time" className="mb-1 block font-bold">Pickup Time <span aria-hidden="true" className="text-brand">*</span></label>
        <input id="time" name="time" type="time" required className="control" />
      </div>
      <div>
        <label htmlFor="dur" className="mb-1 block font-bold">Duration <span aria-hidden="true" className="text-brand">*</span></label>
        <select id="dur" required className="control" value={duration} onChange={(e) => setDuration(Number(e.target.value))}>
          {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>{n} {unit}{n > 1 ? "s" : ""}</option>
          ))}
        </select>
      </div>
      <p className="rounded-control bg-tint p-3" aria-live="polite">
        {total !== null ? (
          <>Estimated total: <span className="price tabular-nums">{formatPKR(total)}</span></>
        ) : (
          <>The daily rate in Lahore is confirmed on WhatsApp.</>
        )}
      </p>
      <button type="submit" className="btn btn-primary w-full">
        Book Now
        <Icon name="arrow-right" size={20} />
      </button>
      {status && (
        <p role="status" className="text-sm text-muted">
          WhatsApp should have opened in a new tab. Press send there to finish your request. Nothing is booked until we reply.{" "}
          <a href={status.url} target="_blank" rel="noopener noreferrer" className="font-bold text-brand underline">Open WhatsApp again</a>
        </p>
      )}
    </form>
  );
}
