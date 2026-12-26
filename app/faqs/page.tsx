import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { kumbhFaqs, officialPortal } from "@/lib/kumbh";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "नाशिक कुंभ सामान्य प्रश्न | अमृत स्नान, यात्रा और सुरक्षा",
  description:
    "नाशिक-त्र्यंबकेश्वर सिंहस्थ 2027 के सामान्य प्रश्न: कुंभ क्या है, अमृत स्नान तिथि, कैसे पहुंचें, पार्क एंड राइड, आपात नंबर और सेवा ऑर्डर।",
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <section className="section">
      <Breadcrumbs items={[{ href: "/faqs", label: "सामान्य प्रश्न" }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: kumbhFaqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <p className="text-sm font-semibold text-[var(--saffron-dark)]">सूचना और उत्तर</p>
      <h1 className="mt-2 text-4xl font-bold text-[var(--maroon)]">सामान्य प्रश्न</h1>
      <p className="mt-3 max-w-3xl leading-7 text-[var(--muted)]">
        नाशिक-त्र्यंबकेश्वर सिंहस्थ के आम सवाल। तिथि या यातायात में अंतर हो तो{" "}
        <a href={officialPortal} className="font-semibold text-[var(--saffron-dark)]" rel="noopener noreferrer" target="_blank">
          आधिकारिक घोषणा
        </a>{" "}
        मान्य होगी।
      </p>
      <div className="mt-8 grid gap-4">
        {kumbhFaqs.map((item) => (
          <article key={item.q} className="card p-5">
            <h2 className="text-lg font-bold text-[var(--maroon)]">{item.q}</h2>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{item.a}</p>
          </article>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/snan-calendar" className="btn-primary">
          स्नान कैलेंडर
        </Link>
        <Link href="/how-to-reach" className="btn-secondary">
          कैसे पहुंचें
        </Link>
        <Link href="/safety" className="btn-secondary">
          सुरक्षा
        </Link>
      </div>
    </section>
  );
}
