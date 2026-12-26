import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { officialPortal } from "@/lib/kumbh";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "नाशिक कुंभ कैसे पहुंचें | हवाई, रेल और सड़क मार्ग",
  description:
    "नाशिक-त्र्यंबकेश्वर कुंभ 2027 कैसे पहुंचें: ओझर हवाई अड्डा, नाशिक रोड स्टेशन, मुंबई-पुणे सड़क, पार्क एंड राइड और घाट तक पैदल मार्ग।",
  path: "/how-to-reach",
});

export default function HowToReachPage() {
  return (
    <section className="section">
      <Breadcrumbs items={[{ href: "/how-to-reach", label: "कैसे पहुंचें" }]} />
      <p className="text-sm font-semibold text-[var(--saffron-dark)]">यात्रा मार्ग</p>
      <h1 className="mt-2 text-4xl font-bold text-[var(--maroon)]">नाशिक कुंभ कैसे पहुंचें</h1>
      <p className="mt-3 max-w-3xl leading-7 text-[var(--muted)]">
        ज्यादातर यात्राओं में नाशिक ही प्रवेश द्वार है। हवाई, रेल या सड़क से नाशिक आएं, फिर त्र्यंबकेश्वर
        जाएं। बुकिंग जल्दी करें और अमृत स्नान से कम से कम एक दिन पहले पहुंचें। अंतिम मार्ग योजना के लिए{" "}
        <a href={officialPortal} className="font-semibold text-[var(--saffron-dark)]" rel="noopener noreferrer" target="_blank">
          आधिकारिक पोर्टल
        </a>{" "}
        देखें।
      </p>

      <div className="relative mt-8 h-56 overflow-hidden rounded-[1.6rem] md:h-80">
        <Image src={photos.godaGhat.src} alt={photos.godaGhat.alt} fill sizes="100vw" className="object-cover" priority />
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <article className="card p-6">
          <h2 className="text-2xl font-bold text-[var(--maroon)]">हवाई मार्ग</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
            नाशिक का हवाई अड्डा शहर से बाहर ओझर में है। अधिक उड़ानों के लिए मुंबई और पुणे नजदीकी बड़े
            हवाई अड्डे हैं। वहां से सड़क या रेल से नाशिक आ सकते हैं।
          </p>
        </article>
        <article className="card p-6">
          <h2 className="text-2xl font-bold text-[var(--maroon)]">रेल मार्ग</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
            मुख्य स्टेशन नाशिक रोड है। देवलाली, ओढा, खेरवाड़ी और कसबे सुकेणे भी पास हैं। स्टेशन से
            पंचवटी, घाट या त्र्यंबकेश्वर के लिए आगे का साधन पहले तय करें।
          </p>
        </article>
        <article className="card p-6">
          <h2 className="text-2xl font-bold text-[var(--maroon)]">सड़क मार्ग</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
            नाशिक मुंबई, पुणे, धुले, गुजरात और छत्रपति संभाजीनगर से राजमार्गों से जुड़ा है। जिस सड़क से
            आएं, उसी की पार्किंग इस्तेमाल करें।
          </p>
        </article>
      </div>

      <article className="card mt-8 p-6">
        <h2 className="text-2xl font-bold text-[var(--maroon)]">प्रमुख शहरों से मार्ग</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--muted)]">
          <li>मुंबई और ठाणे: नाशिक के लिए मुंबई रोड, त्र्यंबकेश्वर के लिए घोटी मार्ग।</li>
          <li>पुणे: नाशिक के लिए पुणे रोड।</li>
          <li>गुजरात: नाशिक के लिए पेठ रोड या दिंडोरी रोड।</li>
          <li>धुले और उत्तर महाराष्ट्र: धुले रोड।</li>
          <li>छत्रपति संभाजीनगर और मराठवाड़ा: संभाजीनगर रोड।</li>
        </ul>
      </article>

      <article className="card mt-5 p-6">
        <h2 className="text-2xl font-bold text-[var(--maroon)]">पार्क एंड राइड</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7 text-[var(--muted)]">
          <li>जिस सड़क से आ रहे हैं, उसी की बाहरी पार्किंग में गाड़ी रखें।</li>
          <li>वहां से आधिकारिक शटल लें, जो घाट के पास आंतरिक पार्किंग तक ले जाएगी।</li>
          <li>आंतरिक पार्किंग से संकेतों के अनुसार पैदल घाट जाएं।</li>
        </ol>
        <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
          पास पार्किंग की उम्मीद में घाट की ओर गाड़ी न ले जाएं। दूसरी सड़क की पार्किंग के लिए शहर पार न
          करें। सड़क किनारे या राजमार्ग पर गाड़ी न खड़ी करें। मैप ऐप अकेले काफी नहीं होते, क्योंकि मेले
          में सड़कें बंद या एकतरफा हो सकती हैं।
        </p>
      </article>

      <article className="card mt-5 p-6">
        <h2 className="text-2xl font-bold text-[var(--maroon)]">नाशिक से त्र्यंबकेश्वर</h2>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          त्र्यंबकेश्वर नाशिक से लगभग 28 किमी दूर है। सामान्य दिन में बस या टैक्सी से करीब एक घंटा लगता
          है। मेले में यह समय कई घंटे हो सकता है। ज्योतिर्लिंग दर्शन के लिए अमृत स्नान वाला दिन न चुनें।
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/snan-calendar" className="btn-primary">
            स्नान तिथि
          </Link>
          <Link href="/safety" className="btn-secondary">
            सुरक्षा
          </Link>
        </div>
      </article>
    </section>
  );
}
