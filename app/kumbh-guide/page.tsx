import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { officialPortal, snanDates } from "@/lib/kumbh";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "नाशिक कुंभ यात्रा जानकारी 2027 | पहली बार आने वालों के लिए",
  description:
    "नाशिक-त्र्यंबकेश्वर सिंहस्थ कुंभ 2027 यात्रा गाइड: दो स्नान स्थल, अमृत स्नान, कैसे पहुंचें, क्या साथ रखें, पहली बार की गलतियां और सुरक्षा।",
  path: "/kumbh-guide",
});

const places = [
  { ...photos.ramkund, title: "रामकुंड, नाशिक", text: "पंचवटी का मुख्य स्नान स्थल। संकल्प और अमृत स्नान यहीं से जुड़े हैं।" },
  { ...photos.kushavartaSnan, title: "कुशावर्त, त्र्यंबकेश्वर", text: "शैव अखाड़ों का स्नान कुंड। 12 सितंबर 2027 का अमृत स्नान यहीं है।" },
  { ...photos.trimbak, title: "त्र्यंबकेश्वर मंदिर", text: "ज्योतिर्लिंग दर्शन। रुद्राभिषेक और नागबली विधि इसी क्षेत्र में होती है।" },
  { ...photos.kalaram, title: "कालाराम मंदिर", text: "पंचवटी का ऐतिहासिक राम मंदिर। स्नान के बाद दर्शन के लिए आम रास्ता।" },
  { ...photos.godaGhat, title: "गोदा घाट", text: "शाम की आरती और घाट दर्शन। भीड़ वाले दिन पैदल मार्ग रखें।" },
  { ...photos.deepDaan, title: "दीपदान", text: "गोदावरी में दीप अर्पित करने की परंपरा। शाम को घाट पर भीड़ रहती है।" },
];

export default function GuidePage() {
  return (
    <section className="section">
      <Breadcrumbs items={[{ href: "/kumbh-guide", label: "यात्रा जानकारी" }]} />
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
            "नाशिक कुंभ 2027 यात्रा गाइड। अमृत स्नान: 2 अगस्त, 31 अगस्त, 11 और 12 सितंबर 2027।",
          url: `${site.url}/kumbh-guide`,
        }}
      />
      <p className="text-sm font-semibold text-[var(--saffron-dark)]">यात्रा जानकारी</p>
      <h1 className="mt-2 text-4xl font-bold text-[var(--maroon)]">नाशिक कुंभ यात्रा जानकारी 2027</h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-[var(--muted)]">
        पहली बार आने वाले श्रद्धालु एक बात समझ लें: यह कुंभ एक नहीं, दो स्थानों पर होता है। वैष्णव
        अखाड़े नाशिक के रामतीर्थ पर और शैव अखाड़े त्र्यंबकेश्वर के कुशावर्त पर स्नान करते हैं। तिथि और
        यातायात की अंतिम सूचना{" "}
        <a href={officialPortal} className="font-semibold text-[var(--saffron-dark)]" rel="noopener noreferrer" target="_blank">
          आधिकारिक पोर्टल
        </a>{" "}
        पर देखें।
      </p>

      <div className="relative mt-8 h-64 overflow-hidden rounded-[1.6rem] md:h-[420px]">
        <Image
          src={photos.kushavartaSnan.src}
          alt={photos.kushavartaSnan.alt}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      </div>

      <article className="card mt-8 p-6">
        <h2 className="text-2xl font-bold text-[var(--maroon)]">अपना यात्रा गाइड बुक करें</h2>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          जानकारी पढ़ने के बाद अगर साथ चलने वाला व्यक्ति चाहिए, तो नाशिक कुंभ सेवा का अपना स्थानीय गाइड
          बुक करें। स्नान, घाट मार्ग और त्र्यंबकेश्वर दर्शन में गाइड परिवार के साथ रहेगा।
        </p>
        <Link href="/yatra-guide-booking" className="btn-primary mt-5">
          गाइड बुकिंग देखें
        </Link>
      </article>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          ["/kumbh-kya-hai", "कुंभ क्या है", "सिंहस्थ और द्वि-कुंभ"],
          ["/snan-calendar", "स्नान कैलेंडर", "अमृत स्नान तिथियां"],
          ["/how-to-reach", "कैसे पहुंचें", "हवाई, रेल, सड़क"],
          ["/safety", "सुरक्षा", "भीड़, घाट, मानसून"],
        ].map(([href, title, text]) => (
          <Link key={href} href={href} className="card p-5 hover:border-[var(--saffron)]">
            <h2 className="text-xl font-bold text-[var(--maroon)]">{title}</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">{text}</p>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 text-2xl font-bold text-[var(--maroon)]">मुख्य तिथियां</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--line)]">
              <th className="py-3 pr-4">तिथि</th>
              <th className="py-3 pr-4">पर्व</th>
              <th className="py-3">स्थान</th>
            </tr>
          </thead>
          <tbody>
            {snanDates.map((item) => (
              <tr key={item.iso + item.name} className="border-b border-[var(--line)]">
                <td className="py-3 pr-4 font-semibold">{item.date}</td>
                <td className="py-3 pr-4">{item.name}</td>
                <td className="py-3 text-[var(--muted)]">{item.place}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 text-2xl font-bold text-[var(--maroon)]">कहां जाएं</h2>
      <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {places.map((place) => (
          <article key={place.title} className="card overflow-hidden">
            <div className="relative h-44">
              <Image src={place.src} alt={place.alt} fill sizes="33vw" className="object-cover" />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-[var(--maroon)]">{place.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{place.text}</p>
            </div>
          </article>
        ))}
      </div>

      <article className="card mt-10 p-6">
        <h2 className="text-2xl font-bold text-[var(--maroon)]">पहली बार आने वालों की आम गलतियां</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--muted)]">
          <li>अमृत स्नान वाले दिन सुबह पहुंचना। कम से कम एक दिन पहले आएं।</li>
          <li>घाट से बहुत दूर ठहरना। स्नान की सुबह लंबी पैदल यात्रा बन जाती है।</li>
          <li>देर से बुकिंग करना। रामतीर्थ के पास कमरे जल्दी भरते हैं।</li>
          <li>भीड़ और मानसून को हल्का समझना। पानी, रेनकोट और आराम पहले से रखें।</li>
          <li>एक ही दिन में सब कुछ करना। स्नान और त्र्यंबकेश्वर दर्शन अलग दिनों में रखें।</li>
        </ul>
      </article>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <article className="card overflow-hidden">
          <div className="relative h-48">
            <Image src={photos.snanGhat.src} alt={photos.snanGhat.alt} fill sizes="50vw" className="object-cover" />
          </div>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-[var(--maroon)]">कैसे पहुंचें</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--muted)]">
              <li>हवाई: नाशिक ओझर, मुंबई या पुणे।</li>
              <li>रेल: नाशिक रोड स्टेशन।</li>
              <li>सड़क: मुंबई, पुणे, धुले और संभाजीनगर मार्ग।</li>
              <li>अमृत स्नान पर घाट के पास वाहन नहीं जाते।</li>
            </ul>
            <Link href="/how-to-reach" className="btn-primary mt-5">
              पूरा मार्ग
            </Link>
          </div>
        </article>
        <article className="card overflow-hidden">
          <div className="relative h-48">
            <Image src={photos.pujaKalash.src} alt={photos.pujaKalash.alt} fill sizes="50vw" className="object-cover" />
          </div>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-[var(--maroon)]">क्या साथ रखें</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--muted)]">
              <li>मूल फोटो पहचान पत्र और दवाइयां</li>
              <li>सूखे कपड़े, रेनकोट, टॉर्च, पानी</li>
              <li>ORS और संपर्क कार्ड</li>
              <li>हल्के 1-2 बैग, भारी सामान आवास पर</li>
            </ul>
            <Link href="/safety" className="btn-secondary mt-5">
              सुरक्षा नियम
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
