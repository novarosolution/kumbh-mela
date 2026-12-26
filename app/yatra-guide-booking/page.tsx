import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GuideForm } from "@/components/guide-form";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { guideServices } from "@/lib/catalog";
import { productPath } from "@/lib/paths";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "नाशिक कुंभ यात्रा गाइड बुकिंग | अपना स्थानीय गाइड",
  description:
    "नाशिक-त्र्यंबकेश्वर कुंभ 2027 के लिए अपना यात्रा गाइड बुक करें। रामकुंड स्नान, घाट मार्ग, त्र्यंबकेश्वर दर्शन, परिवार और अमृत स्नान गाइड।",
  path: "/yatra-guide-booking",
});

export default function GuideBookingPage() {
  return (
    <section className="section">
      <Breadcrumbs items={[{ href: "/yatra-guide-booking", label: "यात्रा गाइड" }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "नाशिक कुंभ यात्रा गाइड बुकिंग",
          itemListElement: guideServices.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${site.url}${productPath(item)}`,
            name: item.name,
          })),
        }}
      />
      <p className="text-sm font-semibold text-[var(--saffron-dark)]">हमारा अपना गाइड</p>
      <h1 className="mt-2 text-4xl font-bold text-[var(--maroon)]">नाशिक कुंभ यात्रा गाइड बुकिंग</h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-[var(--muted)]">
        यात्रा गाइड के लिए हमारा अपना स्थानीय व्यक्ति साथ चलेगा। रामकुंड, पंचवटी, घाट मार्ग और
        त्र्यंबकेश्वर दर्शन में परिवार के साथ रहेगा। तारीख, लोगों की संख्या और आवास पहले लिखें। कीमतें
        शुरुआती हैं, बुकिंग व्हाट्सऐप पर कन्फर्म होगी।
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[photos.kumbhSnan, photos.godaGhat, photos.trimbak].map((photo) => (
          <div key={photo.src} className="relative h-56 overflow-hidden rounded-[1.4rem]">
            <Image src={photo.src} alt={photo.alt} fill sizes="33vw" className="object-cover" />
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {guideServices.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
      <article className="card mt-10 p-6">
        <h2 className="text-2xl font-bold text-[var(--maroon)]">गाइड क्या करेगा</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--muted)]">
          <li>मिलने की जगह और समय पहले तय करेगा।</li>
          <li>घाट, मंदिर और पैदल मार्ग बताएगा।</li>
          <li>भीड़ में परिवार साथ रखेगा, खासकर बुजुर्ग और बच्चों के साथ।</li>
          <li>पंडित पूजा अलग सेवा है। जरूरत हो तो पंडित भी बुक करें।</li>
        </ul>
        <p className="mt-4 text-sm text-[var(--muted)]">
          यात्रा की सामान्य जानकारी{" "}
          <Link href="/kumbh-guide" className="font-semibold text-[var(--saffron-dark)]">
            यात्रा जानकारी
          </Link>{" "}
          पेज पर है।
        </p>
      </article>
      <div className="mt-10">
        <GuideForm />
      </div>
    </section>
  );
}
