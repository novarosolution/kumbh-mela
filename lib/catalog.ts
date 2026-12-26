export type CatalogItem = {
  id: string;
  slug: string;
  name: string;
  short: string;
  description: string;
  price: number;
  mrp?: number;
  category: "gangajal" | "kit" | "pandit" | "guide";
  unit: string;
  badge?: string;
  includes?: string[];
};

export const gangajal: CatalogItem[] = [
  {
    id: "jal-200",
    slug: "gangajal-200ml",
    name: "Gangajal 200 ml",
    short: "A sealed bottle for daily puja and travel.",
    description:
      "Sacred Gangajal in a clean sealed pack. Suitable for the home shrine, abhishek and a Kumbh sankalp. The seal breaks the first time it is opened.",
    price: 129,
    mrp: 199,
    category: "gangajal",
    unit: "200 ml",
    badge: "Most popular",
  },
  {
    id: "jal-500",
    slug: "gangajal-500ml",
    name: "Gangajal 500 ml",
    short: "For family puja, havan and griha pravesh.",
    description:
      "500 ml sealed Gangajal. Enough for a festival, havan and a family sankalp. Packed to reduce leaks.",
    price: 199,
    mrp: 299,
    category: "gangajal",
    unit: "500 ml",
  },
  {
    id: "jal-1l",
    slug: "gangajal-1-litre",
    name: "Gangajal 1 litre",
    short: "For a temple, havan or a larger ritual.",
    description: "A 1 litre Gangajal bottle for regular abhishek, kalash sthapana and religious events.",
    price: 249,
    mrp: 349,
    category: "gangajal",
    unit: "1 litre",
  },
  {
    id: "jal-5l",
    slug: "gangajal-5-litre",
    name: "Gangajal 5 litre kalash pack",
    short: "For a temple, institution or large family.",
    description:
      "A 5 litre Gangajal pack for a temple committee, bhandara or a group puja. Sent in secure packing.",
    price: 699,
    mrp: 899,
    category: "gangajal",
    unit: "5 litre",
    badge: "Bulk",
  },
];

export const kits: CatalogItem[] = [
  {
    id: "kit-snan",
    slug: "kumbh-snan-kit",
    name: "Kumbh snan kit",
    short: "Puja items for a snan sankalp, packed together.",
    description:
      "A ready kit for the Nashik Kumbh snan. Includes a small Gangajal bottle, roli, chandan, mauli and a sankalp card.",
    price: 349,
    mrp: 499,
    category: "kit",
    unit: "1 kit",
    badge: "Snan special",
    includes: ["Gangajal 100 ml", "Roli and chandan", "Mauli", "Sankalp card", "Small bag"],
  },
  {
    id: "kit-survival",
    slug: "kumbh-survival-kit",
    name: "Kumbh survival kit",
    short: "Essentials for a monsoon trip to Nashik.",
    description:
      "A practical kit for the August–September 2027 monsoon mela, planned for crowds, rain and long walks.",
    price: 799,
    mrp: 1099,
    category: "kit",
    unit: "1 kit",
    badge: "Travel essential",
    includes: [
      "Raincoat / poncho",
      "Waterproof phone pouch",
      "Gamcha / towel",
      "ORS and basic first aid",
      "Whistle and family card",
      "Bag for wet clothes",
    ],
  },
  {
    id: "kit-family",
    slug: "parivar-kumbh-kit",
    name: "Family Kumbh kit",
    short: "Snan and safety pack for a family of four.",
    description: "For a family trip to Nashik and Trimbakeshwar. Includes both snan items and survival supplies.",
    price: 1499,
    mrp: 1999,
    category: "kit",
    unit: "4 people",
    includes: ["4 snan kits", "4 waterproof pouches", "Family first aid", "ORS pack", "Contact card"],
  },
  {
    id: "kit-puja",
    slug: "puja-samagri-kit",
    name: "Puja samagri kit",
    short: "For a booked pandit, or for doing the puja yourself.",
    description:
      "Common items for a puja on the Godavari bank. If you book a pandit, the materials are confirmed separately.",
    price: 499,
    mrp: 699,
    category: "kit",
    unit: "1 kit",
    includes: ["Roli, chandan, akshat", "Mauli", "Dhoop and deep", "Flower items", "Gangajal"],
  },
];

export const panditServices: CatalogItem[] = [
  {
    id: "pandit-sankalp",
    slug: "godavari-snan-sankalp",
    name: "Godavari snan sankalp",
    short: "A sankalp with name and gotra at Ramkund or Panchavati.",
    description:
      "An experienced tirtha priest performs the sankalp before the snan. It takes about 45–60 minutes. Language and time are fixed in advance.",
    price: 1100,
    category: "pandit",
    unit: "1 family",
    badge: "Most booked",
  },
  {
    id: "pandit-puja",
    slug: "ramkund-puja",
    name: "Ramkund puja",
    short: "A family puja and aarti sankalp on the Godavari bank.",
    description: "Puja arrangements in the Ramkund area. Materials and dakshina are explained clearly at booking.",
    price: 2100,
    category: "pandit",
    unit: "1 puja",
  },
  {
    id: "pandit-pind",
    slug: "pind-daan-tarpan",
    name: "Pind daan / tarpan",
    short: "Nashik’s well-known rite for ancestors.",
    description:
      "Arrangements for shraddha, tarpan and asthi visarjan at Ramkund or Kushavarta. Send the ancestors’ names in advance.",
    price: 3100,
    category: "pandit",
    unit: "1 rite",
  },
  {
    id: "pandit-rudra",
    slug: "trimbakeshwar-rudrabhishek",
    name: "Trimbakeshwar Rudrabhishek",
    short: "Rudra path and abhishek in the Jyotirlinga area.",
    description:
      "Rudrabhishek arrangements in Trimbakeshwar. Confirm temple rules and darshan time before you travel. A long ritual is harder on an Amrit Snan day.",
    price: 5100,
    category: "pandit",
    unit: "1 abhishek",
  },
  {
    id: "pandit-remote",
    slug: "door-se-sankalp-snan",
    name: "Remote sankalp snan",
    short: "A snan in your name and gotra if you cannot come to Nashik.",
    description:
      "The pandit takes the sankalp in your name and gotra and performs the snan. A photo or video is sent on WhatsApp. Gangajal can be ordered separately.",
    price: 2100,
    category: "pandit",
    unit: "1 sankalp",
    badge: "From home",
  },
  {
    id: "pandit-kaalsarp",
    slug: "kaal-sarp-narayan-nagbali",
    name: "Kaal Sarp / Narayan Nagbali",
    short: "A special Trimbakeshwar rite — ask first.",
    description:
      "This is a long rite. Crowds are heavy around Amrit Snan, so fix the date early. The price depends on the rite and the number of days. The dakshina shown is a starting rate.",
    price: 7500,
    category: "pandit",
    unit: "Starts with an enquiry",
  },
];

export const guideServices: CatalogItem[] = [
  {
    id: "guide-half-nashik",
    slug: "nashik-ghat-guide-aadha-din",
    name: "Nashik ghat guide · half day",
    short: "Our local guide walks Ramkund, Panchavati and the ghats with you.",
    description:
      "Nashik Kumbh Seva’s own guide stays with you for half a day. The guide covers Ramkund, Panchavati, Kalaram and the ghat route. On a crowded day the route and meeting point are fixed in advance. The price is a starting rate and is confirmed by group size.",
    price: 1500,
    category: "guide",
    unit: "Half day · 1 family",
    badge: "Most booked",
    includes: ["Local guide", "Ghat and temple route", "Meeting point fixed", "WhatsApp coordination"],
  },
  {
    id: "guide-snan",
    slug: "ramkund-snan-guide",
    name: "Ramkund snan guide",
    short: "On snan day the guide handles the ghat, queue and return.",
    description:
      "On the morning of the snan our guide stays with the family. The guide helps choose the ghat, the walking route, care for children and elders, and the way back. A pandit sankalp is a separate service.",
    price: 2100,
    category: "guide",
    unit: "1 snan · 1 family",
    includes: ["Snan ghat route", "Company in the crowd", "Family coordination", "Return route"],
  },
  {
    id: "guide-trimbak",
    slug: "trimbakeshwar-darshan-guide",
    name: "Trimbakeshwar darshan guide",
    short: "Your own guide for Kushavarta and the Jyotirlinga darshan.",
    description:
      "In Trimbakeshwar our guide explains Kushavarta, the temple queue and local rules. Darshan can be difficult on an Amrit Snan day; a quieter day is better. Travel from Nashik is arranged separately.",
    price: 2500,
    category: "guide",
    unit: "1 day · Trimbakeshwar",
    includes: ["Kushavarta route", "Temple darshan help", "Local rules", "Return coordination"],
  },
  {
    id: "guide-full-day",
    slug: "nashik-trimbakeshwar-poora-din",
    name: "Nashik + Trimbakeshwar · full day",
    short: "Both places in one day, with our guide all day.",
    description:
      "A full-day guide package. Nashik ghats and temples in the morning, then Trimbakeshwar darshan. Roads may close during the mela, so the timing is confirmed in advance. Vehicle fare is not included unless stated separately.",
    price: 4500,
    category: "guide",
    unit: "Full day · 1 family",
    badge: "Both places",
    includes: ["Full-day guide", "Nashik sites", "Trimbakeshwar darshan", "Coordination through the day"],
  },
  {
    id: "guide-family",
    slug: "parivar-bujurg-guide",
    name: "Family / elderly guide",
    short: "A slower guide for elders, children or a first-time family.",
    description:
      "This guide moves at the family’s pace. The plan uses a less crowded route, rest stops and a contact card. On an Amrit Snan day a quieter time is suggested for elders.",
    price: 3500,
    category: "guide",
    unit: "1 day · family",
    includes: ["Slower route", "Help for elders", "Care for children", "Meeting point"],
  },
  {
    id: "guide-amrit",
    slug: "amrit-snan-guide",
    name: "Amrit Snan guide",
    short: "A guide booked ahead for the most crowded day.",
    description:
      "On Amrit Snan the crowd and routes keep changing. Our guide fixes the meeting point, walking route and return a day earlier. Seats fill quickly. The price is a starting rate and is confirmed by date and family size.",
    price: 5500,
    category: "guide",
    unit: "1 Amrit Snan day",
    badge: "Book early",
    includes: ["Plan a day ahead", "Amrit Snan route", "Family together", "Emergency coordination"],
  },
];

export const allItems = [...gangajal, ...kits, ...panditServices, ...guideServices];

export function getItem(id: string) {
  return allItems.find((item) => item.id === id);
}

export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
