import Image from "next/image";
import Link from "next/link";
import { formatPrice, type CatalogItem } from "@/lib/catalog";
import { isProductShot, productPath, productPhoto } from "@/lib/paths";
import { AddToCartButton } from "./add-to-cart-button";

export function ProductCard({ item }: { item: CatalogItem }) {
  const href = productPath(item);
  const photo = productPhoto(item);
  const productShot = isProductShot(item);

  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <Link
        href={href}
        className={productShot ? "relative block aspect-square bg-[#f7efe4]" : "relative block h-44"}
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className={productShot ? "object-contain" : "object-cover"}
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        {item.badge ? (
          <span className="mb-2 w-fit rounded-full bg-[var(--saffron)]/15 px-3 py-1 text-xs font-semibold text-[var(--saffron-dark)]">
            {item.badge}
          </span>
        ) : null}
        <h3 className="text-xl font-bold text-[var(--maroon)]">
          <Link href={href}>{item.name}</Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-[var(--muted)]">{item.short}</p>
        {item.includes ? (
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[var(--ink)]">
            {item.includes.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        ) : null}
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-2xl font-bold text-[var(--ink)]">{formatPrice(item.price)}</p>
            {item.mrp ? (
              <p className="text-sm text-[var(--muted)] line-through">{formatPrice(item.mrp)}</p>
            ) : (
              <p className="text-sm text-[var(--muted)]">{item.unit}</p>
            )}
          </div>
          <AddToCartButton id={item.id} />
        </div>
        <Link href={href} className="mt-3 text-sm font-semibold text-[var(--saffron-dark)]">
          Full details
        </Link>
      </div>
    </article>
  );
}
