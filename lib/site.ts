export const site = {
  name: "Nashik Kumbh Seva",
  nameEn: "Nashik Kumbh Seva",
  tagline: "Gangajal, pandit, yatra guide and Kumbh kits",
  url: "https://nashikkumbhseva.in",
  locale: "en_IN",
  whatsapp: "919999999999",
  phoneDisplay: "+91 99999 99999",
  email: "seva@nashikkumbhseva.in",
  city: "Nashik, Maharashtra",
  officialPortal: "https://simhasthamahakumbh.maharashtra.gov.in/",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/snan-calendar", label: "Snan dates" },
  { href: "/yatra-guide-booking", label: "Yatra guide" },
  { href: "/gangajal", label: "Gangajal" },
  { href: "/pandit-booking", label: "Pandit booking" },
  { href: "/kumbh-kit", label: "Kumbh kit" },
  { href: "/contact", label: "Contact" },
] as const;

export const infoNav = [
  { href: "/kumbh-kya-hai", label: "What is Kumbh" },
  { href: "/kumbh-guide", label: "Yatra information" },
  { href: "/snan-calendar", label: "Snan calendar" },
  { href: "/how-to-reach", label: "How to reach" },
  { href: "/safety", label: "Safety" },
  { href: "/faqs", label: "FAQs" },
  { href: "/about", label: "About us" },
] as const;

export function waLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
