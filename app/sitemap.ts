import type { MetadataRoute } from "next";
import { allItems } from "@/lib/catalog";
import { productPath } from "@/lib/paths";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/kumbh-kya-hai", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/snan-calendar", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/how-to-reach", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/safety", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/faqs", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/kumbh-guide", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/yatra-guide-booking", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/gangajal", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/pandit-booking", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/kumbh-kit", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/contact", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.5, changeFrequency: "monthly" as const },
  ];

  return [
    ...pages.map((page) => ({
      url: `${site.url}${page.path || "/"}`,
      lastModified: "2026-12-22",
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...allItems.map((item) => ({
      url: `${site.url}${productPath(item)}`,
      lastModified: "2026-12-22",
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
