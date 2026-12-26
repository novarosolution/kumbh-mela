"use client";

import Link from "next/link";
import { useState } from "react";
import { nav, site } from "@/lib/site";
import { useCart } from "./cart-provider";

export function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-[var(--maroon)] px-4 py-1.5 text-center text-xs text-[#f8efe4]">
        Independent service website · Nashik–Trimbakeshwar Simhastha 2027 · Check official notices on the government portal
      </div>
      <div className="border-b border-[var(--line)] bg-[color:var(--cream)]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--saffron)] text-lg font-bold text-white">
              ॐ
            </span>
            <span>
              <span className="block text-lg font-bold leading-tight text-[var(--maroon)]">
                {site.name}
              </span>
              <span className="block text-xs text-[var(--muted)]">Gangajal · Pandit · Guide · Kit</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-5 text-sm font-medium md:flex">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-[var(--saffron)]">
                {item.label}
              </Link>
            ))}
            <Link href="/cart" className="btn-secondary !py-2">
              Cart {count > 0 ? `(${count})` : ""}
            </Link>
          </nav>

          <button
            type="button"
            className="rounded-lg border border-[var(--line)] px-3 py-2 text-sm md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Open menu"
          >
            Menu
          </button>
        </div>

        {open ? (
          <div className="border-t border-[var(--line)] px-4 py-3 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              ))}
              <Link href="/cart" onClick={() => setOpen(false)}>
                Cart {count > 0 ? `(${count})` : ""}
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
