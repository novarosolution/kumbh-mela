import Link from "next/link";
import { infoNav, nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--line)] bg-[var(--maroon)] text-[#f8efe4]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-4">
        <div>
          <p className="text-xl font-bold">{site.name}</p>
          <p className="mt-2 text-sm text-[#f0dcc8]">{site.tagline}</p>
          <p className="mt-4 text-sm text-[#f0dcc8]">{site.city}</p>
        </div>
        <div>
          <p className="font-semibold">Services</p>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:underline">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-semibold">Kumbh information</p>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            {infoNav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:underline">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-semibold">Important notice</p>
          <p className="mt-3 text-sm leading-6 text-[#f0dcc8]">
            This is an independent service website. It is not the official website of the Government of
            Maharashtra or the Nashik-Trimbakeshwar Kumbh Mela Authority. For snan dates and travel rules, see the{" "}
            <a href={site.officialPortal} className="underline" rel="noopener noreferrer" target="_blank">
              official Simhastha portal
            </a>
            . Emergency: 112.
          </p>
          <p className="mt-3 text-xs leading-5 text-[#f0dcc8]">
            Ghat, temple, pandit and Gangajali photos are from Wikimedia Commons. Gangajal pack photos are illustrative.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-[#f0dcc8]">
        © 2026 {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
