import Link from "next/link";
import { JsonLd } from "./json-ld";
import { site } from "@/lib/site";

export function Breadcrumbs({
  items,
}: {
  items: Array<{ href: string; label: string }>;
}) {
  const trail = [{ href: "/", label: "Home" }, ...items];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.label,
            item: `${site.url}${item.href === "/" ? "" : item.href}`,
          })),
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-[var(--muted)]">
        <ol className="flex flex-wrap gap-2">
          {trail.map((item, index) => (
            <li key={item.href} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden>/</span> : null}
              {index === trail.length - 1 ? (
                <span className="text-[var(--ink)]">{item.label}</span>
              ) : (
                <Link href={item.href} className="hover:text-[var(--saffron-dark)]">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
