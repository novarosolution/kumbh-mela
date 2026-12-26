import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { kits } from "@/lib/catalog";
import { productPath } from "@/lib/paths";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "कुंभ स्नान किट और सर्वाइवल किट",
  description:
    "नाशिक कुंभ 2027 के लिए स्नान किट, पूजा सामग्री और मानसून सर्वाइवल किट। रेनकोट, फर्स्ट एड, गमछा और फैमिली पैक।",
  path: "/kumbh-kit",
});

export default function KitPage() {
  return (
    <section className="section">
      <Breadcrumbs items={[{ href: "/kumbh-kit", label: "कुंभ किट" }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "कुंभ किट",
          itemListElement: kits.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${site.url}${productPath(item)}`,
            name: item.name,
          })),
        }}
      />
      <p className="text-sm font-semibold text-[var(--saffron-dark)]">यात्रा तैयारी</p>
      <h1 className="mt-2 text-4xl font-bold text-[var(--maroon)]">कुंभ स्नान किट और सर्वाइवल किट</h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-[var(--muted)]">
        नाशिक कुंभ मानसून में है। स्नान सामग्री के साथ बारिश, भीड़ और लंबे पैदल रास्ते का सामान भी
        रखें। नीचे दिए पैक कार्ट में डालकर व्हाट्सऐप पर ऑर्डर कर सकते हैं।
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {kits.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
