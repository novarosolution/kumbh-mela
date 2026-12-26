import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { officialPortal, snanDates } from "@/lib/kumbh";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "नाशिक कुंभ स्नान कैलेंडर 2027 | अमृत स्नान तिथि",
  description:
    "नाशिक-त्र्यंबकेश्वर सिंहस्थ 2027 स्नान कैलेंडर: ध्वजारोहण, नगर प्रदक्षिणा, अमृत स्नान 2 अगस्त, 31 अगस्त, 11 और 12 सितंबर, तथा ध्वजावतरण।",
  path: "/snan-calendar",
});

export default function SnanCalendarPage() {
  return (
    <section className="section">
      <Breadcrumbs items={[{ href: "/snan-calendar", label: "स्नान कैलेंडर" }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: "नाशिक-त्र्यंबकेश्वर सिंहस्थ कुंभ मेला 2027",
          startDate: "2026-10-31",
          endDate: "2028-07-24",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          eventStatus: "https://schema.org/EventScheduled",
          location: {
            "@type": "Place",
            name: "रामतीर्थ और कुशावर्त",
            address: {
              "@type": "PostalAddress",
              addressLocality: "नाशिक",
              addressRegion: "महाराष्ट्र",
              addressCountry: "IN",
            },
          },
          description:
            "अमृत स्नान: 2 अगस्त, 31 अगस्त, 11 सितंबर नाशिक और 12 सितंबर त्र्यंबकेश्वर 2027।",
          url: `${site.url}/snan-calendar`,
        }}
      />
      <p className="text-sm font-semibold text-[var(--saffron-dark)]">स्नान, मुहूर्त और अनुष्ठान</p>
      <h1 className="mt-2 text-4xl font-bold text-[var(--maroon)]">स्नान कैलेंडर 2027</h1>
      <p className="mt-3 max-w-3xl leading-7 text-[var(--muted)]">
        सिंहस्थ 31 अक्टूबर 2026 से 24 जुलाई 2028 तक चलेगा। अमृत स्नान के दिन नाशिक में 2 अगस्त, 31
        अगस्त और 11 सितंबर 2027 हैं, तथा त्र्यंबकेश्वर में 12 सितंबर 2027। यात्रा से पहले{" "}
        <a href={officialPortal} className="font-semibold text-[var(--saffron-dark)]" rel="noopener noreferrer" target="_blank">
          आधिकारिक पोर्टल
        </a>{" "}
        पर ताजा सूचना मिलाएं।
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {snanDates.map((item) => (
          <article key={item.iso + item.name} className="card p-5">
            <p className="text-sm font-semibold text-[var(--saffron-dark)]">
              {item.kind} · {item.date}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[var(--maroon)]">{item.name}</h2>
            <p className="mt-2 text-sm text-[var(--ink)]">{item.place}</p>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.note}</p>
          </article>
        ))}
      </div>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <caption className="mb-3 text-left text-lg font-bold text-[var(--maroon)]">पूरी तिथि सूची</caption>
          <thead>
            <tr className="border-b border-[var(--line)]">
              <th className="py-3 pr-4">तिथि</th>
              <th className="py-3 pr-4">पर्व</th>
              <th className="py-3 pr-4">स्थान</th>
              <th className="py-3">विवरण</th>
            </tr>
          </thead>
          <tbody>
            {snanDates.map((item) => (
              <tr key={`row-${item.iso}-${item.name}`} className="border-b border-[var(--line)]">
                <td className="py-3 pr-4 font-semibold">{item.date}</td>
                <td className="py-3 pr-4">{item.name}</td>
                <td className="py-3 pr-4">{item.place}</td>
                <td className="py-3 text-[var(--muted)]">{item.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <article className="card mt-10 p-6">
        <h2 className="text-2xl font-bold text-[var(--maroon)]">अमृत स्नान के दिन क्या होता है</h2>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          अमृत स्नान के दिन अखाड़े तय क्रम में शोभायात्रा निकालकर पहले स्नान करते हैं। उसके बाद लाखों
          श्रद्धालु डुबकी लगाते हैं। ये मेले के सबसे भीड़ वाले दिन हैं। घाट के पास वाहन नहीं जाते।
          अखाड़ा जुलूस का रास्ता न काटें। बुजुर्ग, गर्भवती और छोटे बच्चों के साथ शांत पर्वणी दिन चुनना
          बेहतर है।
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/how-to-reach" className="btn-primary">
            कैसे पहुंचें
          </Link>
          <Link href="/safety" className="btn-secondary">
            सुरक्षा नियम
          </Link>
        </div>
      </article>
    </section>
  );
}
