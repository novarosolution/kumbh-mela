import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { PanditForm } from "@/components/pandit-form";
import { panditServices } from "@/lib/catalog";
import { productPath } from "@/lib/paths";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "नाशिक पंडित बुकिंग | स्नान संकल्प और पूजा",
  description:
    "नाशिक कुंभ 2027 के लिए पंडित बुक करें। गोदावरी स्नान संकल्प, रामकुंड पूजा, पिंड दान, त्र्यंबकेश्वर रुद्राभिषेक और दूर से संकल्प स्नान।",
  path: "/pandit-booking",
});

export default function PanditPage() {
  return (
    <section className="section">
      <Breadcrumbs items={[{ href: "/pandit-booking", label: "पंडित बुकिंग" }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "नाशिक पंडित बुकिंग",
          itemListElement: panditServices.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${site.url}${productPath(item)}`,
            name: item.name,
          })),
        }}
      />
      <p className="text-sm font-semibold text-[var(--saffron-dark)]">तीर्थ पुरोहित सेवा</p>
      <h1 className="mt-2 text-4xl font-bold text-[var(--maroon)]">नाशिक पंडित बुकिंग</h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-[var(--muted)]">
        रामकुंड, पंचवटी और त्र्यंबकेश्वर के लिए पंडित बुक करें। नाम, गोत्र, तारीख और स्थान पहले लिखें।
        अमृत स्नान वाले दिन भीड़ बहुत रहती है, लंबी विधि उसके आगे-पीछे रखें।
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[photos.panditAarti, photos.panditShiv, photos.panditGhat].map((photo) => (
          <div key={photo.src} className="relative h-56 overflow-hidden rounded-[1.4rem]">
            <Image src={photo.src} alt={photo.alt} fill sizes="33vw" className="object-cover" />
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {panditServices.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
      <div className="mt-10">
        <PanditForm />
      </div>
    </section>
  );
}
