"use client";

import { FormEvent, useState } from "react";
import { waLink } from "@/lib/site";

export function GuideForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = [
      "Yatra guide booking enquiry",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Service: ${data.get("service")}`,
      `Date: ${data.get("date")}`,
      `Place: ${data.get("place")}`,
      `People: ${data.get("people")}`,
      `Note: ${data.get("note")}`,
    ].join("\n");
    window.open(waLink(text), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="card grid gap-4 p-6 md:grid-cols-2">
      <h2 className="text-2xl font-bold text-[var(--maroon)] md:col-span-2">Guide booking form</h2>
      <input className="input" name="name" required placeholder="Full name" />
      <input className="input" name="phone" required placeholder="Mobile number" />
      <select className="input" name="service" required defaultValue="">
        <option value="" disabled>
          Choose a guide service
        </option>
        <option>Nashik ghat guide · half day</option>
        <option>Ramkund snan guide</option>
        <option>Trimbakeshwar darshan guide</option>
        <option>Nashik + Trimbakeshwar · full day</option>
        <option>Family / elderly guide</option>
        <option>Amrit Snan guide</option>
      </select>
      <input className="input" name="date" type="date" required />
      <select className="input" name="place" required defaultValue="Ramkund, Nashik">
        <option>Ramkund, Nashik</option>
        <option>Panchavati, Nashik</option>
        <option>Kushavarta, Trimbakeshwar</option>
        <option>Both Nashik and Trimbakeshwar</option>
      </select>
      <input className="input" name="people" required placeholder="How many people" />
      <textarea
        className="input md:col-span-2"
        name="note"
        rows={4}
        placeholder="Stay, elders/children, or other notes"
      />
      <button className="btn-primary md:col-span-2" type="submit">
        Send on WhatsApp
      </button>
      {sent ? (
        <p className="text-sm text-[var(--muted)] md:col-span-2">
          WhatsApp should have opened. If the number is not set yet, see the contact page.
        </p>
      ) : null}
    </form>
  );
}
