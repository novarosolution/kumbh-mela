import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { kumbhFacts, officialPortal } from "@/lib/kumbh";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "कुंभ मेला क्या है | नाशिक त्र्यंबकेश्वर सिंहस्थ 2027",
  description:
    "नाशिक-त्र्यंबकेश्वर सिंहस्थ कुंभ क्या है: द्वि-कुंभ, रामतीर्थ, कुशावर्त, गोदावरी, पंचवटी और त्र्यंबकेश्वर ज्योतिर्लिंग की जानकारी हिंदी में।",
  path: "/kumbh-kya-hai",
});

export default function WhatIsKumbhPage() {
  return (
    <section className="section">
      <Breadcrumbs items={[{ href: "/kumbh-kya-hai", label: "कुंभ क्या है" }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "कुंभ मेला क्या है — नाशिक त्र्यंबकेश्वर सिंहस्थ 2027",
          inLanguage: "hi-IN",
          author: { "@type": "Organization", name: site.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: `${site.url}/kumbh-kya-hai`,
        }}
      />
      <p className="text-sm font-semibold text-[var(--saffron-dark)]">सिंहस्थ परिचय</p>
      <h1 className="mt-2 text-4xl font-bold text-[var(--maroon)]">कुंभ मेला क्या है?</h1>
      <p className="mt-4 max-w-3xl leading-7 text-[var(--muted)]">
        कुंभ एक विशाल हिंदू तीर्थ है, जिसका केंद्र पवित्र नदी में स्नान है। यह हरिद्वार, प्रयागराज,
        उज्जैन और नाशिक-त्र्यंबकेश्वर में लगभग हर बारह वर्ष में आता है। नाशिक-त्र्यंबकेश्वर में इस पर्व
        को सिंहस्थ कहते हैं, क्योंकि यह तब होता है जब बृहस्पति सिंह राशि में प्रवेश करते हैं।
      </p>

      <div className="relative mt-8 h-64 overflow-hidden rounded-[1.6rem] md:h-[380px]">
        <Image src={photos.ramkund.src} alt={photos.ramkund.alt} fill sizes="100vw" className="object-cover" priority />
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <article className="card p-6">
          <h2 className="text-2xl font-bold text-[var(--maroon)]">कुंभ शब्द और बारह वर्ष</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
            संस्कृत में कुंभ का अर्थ कलश है और मेला का अर्थ समागम। कथा समुद्र मंथन से जुड़ी है। देव और
            असुरों ने अमृत कलश के लिए संघर्ष किया। परंपरा मानती है कि अमृत की बूंदें हरिद्वार, प्रयाग,
            उज्जैन और नाशिक-त्र्यंबकेश्वर पर गिरीं। बृहस्पति को राशि चक्र पूरा करने में लगभग बारह वर्ष
            लगते हैं, इसलिए कुंभ भी बारह वर्ष के चक्र पर आता है।
          </p>
        </article>
        <article className="card p-6">
          <h2 className="text-2xl font-bold text-[var(--maroon)]">द्वि-कुंभ क्यों कहा जाता है</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
            नाशिक-त्र्यंबकेश्वर सिंहस्थ एक नहीं, दो पवित्र स्थलों पर एक साथ होता है। नाशिक में गोदावरी
            तट पर रामतीर्थ है, जहां वैष्णव अखाड़े स्नान करते हैं। त्र्यंबकेश्वर में कुशावर्त तीर्थ है,
            जहां शैव अखाड़े स्नान करते हैं। दोनों {kumbhFacts.distance} दूर हैं।
          </p>
        </article>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <article className="card overflow-hidden">
          <div className="relative h-52">
            <Image src={photos.kumbhSnan.src} alt={photos.kumbhSnan.alt} fill sizes="50vw" className="object-cover" />
          </div>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-[var(--maroon)]">रामतीर्थ और पंचवटी</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              रामायण के अनुसार भगवान राम, सीता और लक्ष्मण ने पंचवटी में गोदावरी तट पर निवास किया।
              रामतीर्थ, सीता गुफा, तपोवन और कालाराम मंदिर इसी स्मृति से जुड़े हैं। वैष्णव परंपरा में
              रामतीर्थ स्नान का मुख्य स्थल है।
            </p>
          </div>
        </article>
        <article className="card overflow-hidden">
          <div className="relative h-52">
            <Image src={photos.trimbak.src} alt={photos.trimbak.alt} fill sizes="50vw" className="object-cover" />
          </div>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-[var(--maroon)]">कुशावर्त और त्र्यंबकेश्वर</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              त्र्यंबकेश्वर बारह ज्योतिर्लिंगों में से एक है। कुशावर्त को गोदावरी का दृश्य उद्गम माना
              जाता है। ब्रह्मगिरि पर गंगावतार की कथा है, इसलिए गोदावरी को दक्षिण की गंगा भी कहा जाता है।
            </p>
          </div>
        </article>
      </div>

      <article className="card mt-10 p-6">
        <h2 className="text-2xl font-bold text-[var(--maroon)]">यह सिंहस्थ कब है</h2>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          पिछला नाशिक-त्र्यंबकेश्वर सिंहस्थ {kumbhFacts.lastHeld} में हुआ था। वर्तमान सिंहस्थ{" "}
          {kumbhFacts.start} से {kumbhFacts.end} तक है। मुख्य मेला अवधि {kumbhFacts.melaPeriod} है।
          अगला सिंहस्थ {kumbhFacts.nextHeld} में आएगा। कुंभ मेला 2017 से यूनेस्को की अमूर्त सांस्कृतिक
          धरोहर सूची में भी है।
        </p>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          तिथि और व्यवस्था बदल सकती है। अंतिम सूचना के लिए{" "}
          <a href={officialPortal} className="font-semibold text-[var(--saffron-dark)]" rel="noopener noreferrer" target="_blank">
            आधिकारिक सिंहस्थ पोर्टल
          </a>{" "}
          देखें।
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/snan-calendar" className="btn-primary">
            स्नान कैलेंडर
          </Link>
          <Link href="/kumbh-guide" className="btn-secondary">
            यात्रा जानकारी
          </Link>
          <Link href="/yatra-guide-booking" className="btn-secondary">
            गाइड बुक करें
          </Link>
        </div>
      </article>
    </section>
  );
}
