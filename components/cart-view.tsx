"use client";

import Link from "next/link";
import { FormEvent } from "react";
import { formatPrice } from "@/lib/catalog";
import { waLink } from "@/lib/site";
import { useCart } from "./cart-provider";

export function CartView() {
  const { items, total, setQty, remove, clear, ready } = useCart();

  function checkout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = items.map(
      (line) => `• ${line.product.name} × ${line.qty} = ${formatPrice(line.product.price * line.qty)}`,
    );
    const text = [
      "New order — Nashik Kumbh Seva",
      ...lines,
      `Total: ${formatPrice(total)}`,
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Address: ${data.get("address")}`,
      `Note: ${data.get("note") || "-"}`,
    ].join("\n");
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  }

  if (!ready) {
    return <div className="card p-8 text-center">Loading cart...</div>;
  }

  if (items.length === 0) {
    return (
      <div className="card p-8 text-center">
        <p>Your cart is empty.</p>
        <Link href="/gangajal" className="btn-primary mt-4">
          See Gangajal
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="grid gap-4">
        {items.map((line) => (
          <article key={line.id} className="card flex flex-wrap items-center justify-between gap-4 p-5">
            <div>
              <h2 className="text-lg font-bold">{line.product.name}</h2>
              <p className="text-sm text-[var(--muted)]">{formatPrice(line.product.price)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="btn-secondary !px-3" onClick={() => setQty(line.id, line.qty - 1)}>
                −
              </button>
              <span className="w-8 text-center font-bold">{line.qty}</span>
              <button type="button" className="btn-secondary !px-3" onClick={() => setQty(line.id, line.qty + 1)}>
                +
              </button>
              <button type="button" className="text-sm text-[var(--maroon)]" onClick={() => remove(line.id)}>
                Remove
              </button>
            </div>
          </article>
        ))}
        <button type="button" className="w-fit text-sm text-[var(--muted)]" onClick={clear}>
          Empty cart
        </button>
      </div>

      <form onSubmit={checkout} className="card grid h-fit gap-3 p-5">
        <p className="text-xl font-bold">Total {formatPrice(total)}</p>
        <input className="input" name="name" required placeholder="Full name" />
        <input className="input" name="phone" required placeholder="Mobile number" />
        <textarea className="input" name="address" required rows={3} placeholder="Full address" />
        <textarea className="input" name="note" rows={3} placeholder="Gotra / date / other note" />
        <button className="btn-primary" type="submit">
          Send order on WhatsApp
        </button>
      </form>
    </div>
  );
}
