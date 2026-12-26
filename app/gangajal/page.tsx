import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { gangajal } from "@/lib/catalog";
import { productPath } from "@/lib/paths";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "गंगाजल खरीदें ऑनलाइन",
  description:
    "नाशिक कुंभ 2027 के लिए सील बंद गंगाजल खरीदें। 200 मिली, 500 मिली, 1 लीटर और 5 लीटर पैक। पूजा, अभिषेक और संकल्प के लिए घर डिलीवरी।",
  path: "/gangajal",
});

const faqs = [
  {
    q: "गंगाजल किस काम आता है?",
    a: "घर के मंदिर, अभिषेक, हवन, गृह प्रवेश और कुंभ संकल्प के लिए गंगाजल इस्तेमाल होता है।",
  },
  {
    q: "क्या गंगाजल घर डिलीवर होगा?",
    a: "हाँ। पैक चुनकर व्हाट्सऐप पर ऑर्डर भेजें। डिलीवरी पते के अनुसार कन्फर्म की जाएगी।",
  },
];

export default function GangajalPage() {
  return (
    <section className="section">
      <Breadcrumbs items={[{ href: "/gangajal", label: "गंगाजल" }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "गंगाजल",
          itemListElement: gangajal.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${site.url}${productPath(item)}`,
            name: item.name,
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <p className="text-sm font-semibold text-[var(--saffron-dark)]">ऑनलाइन गंगाजल</p>
      <h1 className="mt-2 text-4xl font-bold text-[var(--maroon)]">गंगाजल खरीदें ऑनलाइन</h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-[var(--muted)]">
        घर के मंदिर, अभिषेक, हवन और नाशिक कुंभ संकल्प के लिए सील बंद गंगाजल। पैक चुनें, कार्ट में डालें
        और व्हाट्सऐप पर ऑर्डर भेजें। कीमतें शुरुआती हैं, डिलीवरी आपके पते के अनुसार कन्फर्म होगी।
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 md:items-stretch">
        <div className="relative min-h-64 overflow-hidden rounded-[1.6rem] md:min-h-full">
          <Image src={photos.gangajali.src} alt={photos.gangajali.alt} fill sizes="50vw" className="object-cover" priority />
        </div>
        <div className="relative aspect-square overflow-hidden rounded-[1.6rem] bg-[#f7efe4]">
          <Image src={photos.gangajal1l.src} alt={photos.gangajal1l.alt} fill sizes="50vw" className="object-contain" />
        </div>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {gangajal.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
      <div className="card mt-10 p-6">
        <h2 className="text-2xl font-bold text-[var(--maroon)]">गंगाजल कैसे इस्तेमाल करें</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--muted)]">
          <li>पूजा शुरू करने से पहले हाथ धोकर बोतल साफ जगह रखें।</li>
          <li>कलश, अभिषेक या स्नान जल में कुछ बूंदें मिला सकते हैं।</li>
          <li>सील पहली बार आप ही खोलें। बोतल को धूप और गंदगी से बचाकर रखें।</li>
        </ul>
        <p className="mt-4 text-sm text-[var(--muted)]">सवाल हो तो {site.phoneDisplay} पर लिखें।</p>
      </div>
      <div className="mt-8 grid gap-4">
        {faqs.map((item) => (
          <article key={item.q} className="card p-5">
            <h2 className="font-bold">{item.q}</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.a}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
