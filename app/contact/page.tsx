import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMeta } from "@/lib/seo";
import { site, waLink } from "@/lib/site";

export const metadata = pageMeta({
  title: "संपर्क करें | गंगाजल, पंडित और यात्रा गाइड",
  description: "गंगाजल ऑर्डर, पंडित बुकिंग, यात्रा गाइड और कुंभ किट के लिए नाशिक कुंभ सेवा से संपर्क करें।",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="section">
      <Breadcrumbs items={[{ href: "/contact", label: "संपर्क" }]} />
      <h1 className="text-4xl font-bold text-[var(--maroon)]">संपर्क</h1>
      <p className="mt-3 max-w-2xl text-[var(--muted)]">
        ऑर्डर, पंडित बुकिंग, यात्रा गाइड या किट के सवाल के लिए व्हाट्सऐप सबसे तेज रहेगा। नंबर जल्द अपडेट किया जाएगा।
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <article className="card p-6">
          <p className="font-bold">व्हाट्सऐप / फोन</p>
          <p className="mt-2">{site.phoneDisplay}</p>
          <a className="btn-primary mt-4" href={waLink("नमस्ते, नाशिक कुंभ सेवा के बारे में जानकारी चाहिए।")}>
            व्हाट्सऐप खोलें
          </a>
        </article>
        <article className="card p-6">
          <p className="font-bold">ईमेल और स्थान</p>
          <p className="mt-2">{site.email}</p>
          <p className="mt-1 text-[var(--muted)]">{site.city}</p>
        </article>
      </div>
    </section>
  );
}
