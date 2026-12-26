import type { Metadata } from "next";
import { site } from "./site";

const ogImage = {
  url: "/photos/ramkund.jpg",
  width: 1600,
  height: 1200,
  alt: "Ramkund, Nashik Kumbh",
};

export function pageMeta({
  title,
  description,
  path,
  index = true,
}: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
}): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url || site.url,
      languages: { "en-IN": url || site.url },
    },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url: url || site.url,
      locale: site.locale,
      siteName: site.name,
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}
