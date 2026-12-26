import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { formatPrice, type CatalogItem } from "@/lib/catalog";
import { categoryLabel, categoryPath, isProductShot, productImage, productPath, productPhoto } from "@/lib/paths";
import { site } from "@/lib/site";

export function ProductDetail({ item }: { item: CatalogItem }) {
  const path = productPath(item);
  const image = productImage(item);
  const photo = productPhoto(item);
  const productShot = isProductShot(item);

  return (
    <section className="section">
      <Breadcrumbs
        items={[
          { href: categoryPath(item.category), label: categoryLabel(item.category) },
          { href: path, label: item.name },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: item.name,
          description: item.description,
          image: `${site.url}${image}`,
          sku: item.id,
          brand: { "@type": "Brand", name: site.name },
          offers: {
            "@type": "Offer",
            url: `${site.url}${path}`,
            priceCurrency: "INR",
            price: item.price,
            availability: "https://schema.org/InStock",
            itemCondition: "https://schema.org/NewCondition",
          },
        }}
      />
      <div className="grid gap-8 md:grid-cols-2">
        <div
          className={
            productShot
              ? "relative aspect-square overflow-hidden rounded-[1.6rem] bg-[#f7efe4]"
              : "relative min-h-[320px] overflow-hidden rounded-[1.6rem] md:min-h-[420px]"
          }
        >
          <Image
            src={image}
            alt={photo.alt}
            fill
            sizes="50vw"
            className={productShot ? "object-contain" : "object-cover"}
            priority
          />
        </div>
        <div>
          <p className="text-sm font-semibold text-[var(--saffron-dark)]">
            {categoryLabel(item.category)}
          </p>
          <h1 className="mt-2 text-4xl font-bold text-[var(--maroon)]">{item.name}</h1>
          <p className="mt-4 leading-7 text-[var(--muted)]">{item.description}</p>
          {item.includes ? (
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">
              {item.includes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          ) : null}
          <p className="mt-6 text-3xl font-bold">{formatPrice(item.price)}</p>
          <p className="mt-1 text-sm text-[var(--muted)]">{item.unit}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <AddToCartButton id={item.id} />
            <Link href={categoryPath(item.category)} className="btn-secondary">
              More options
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
