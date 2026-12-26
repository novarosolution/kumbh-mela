import Image from "next/image";
import Link from "next/link";
import { Countdown } from "@/components/countdown";
import { HeroCarousel } from "@/components/hero-carousel";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { gangajal, guideServices, kits, panditServices } from "@/lib/catalog";
import { emergencyNumbers, kumbhFaqs, officialPortal, snanDates } from "@/lib/kumbh";
import { photos } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = {
  ...pageMeta({
    title: "नाशिक कुंभ मेला 2027 | सिंहस्थ, गाइड, गंगाजल और पंडित",
    description:
      "नाशिक-त्र्यंबकेश्वर सिंहस्थ कुंभ 2027: कुंभ क्या है, स्नान कैलेंडर, अपना यात्रा गाइड, गंगाजल, पंडित बुकिंग और कुंभ किट।",
    path: "/",
  }),
  title: {
    absolute: "नाशिक कुंभ मेला 2027 | सिंहस्थ, गाइड, गंगाजल और पंडित",
  },
};

const places = [
  { ...photos.ramkund, title: "रामतीर्थ / रामकुंड", text: "भगवान राम से जुड़ा पंचवटी का पवित्र कुंड। वैष्णव अखाड़ों का स्नान स्थल।" },
  { ...photos.kushavarta, title: "कुशावर्त तीर्थ", text: "त्र्यंबकेश्वर में गोदावरी का पवित्र उद्गम। शैव अखाड़ों का स्नान स्थल।" },
  { ...photos.kalaram, title: "कालाराम मंदिर", text: "पंचवटी का ऐतिहासिक राम मंदिर।" },
  { ...photos.trimbakNight, title: "त्र्यंबकेश्वर ज्योतिर्लिंग", text: "बारह ज्योतिर्लिंगों में से एक। कुशावर्त इसी क्षेत्र में है।" },
  { ...photos.godaGhat, title: "गोदा घाट", text: "गोदावरी के घाट, आरती और संध्या दर्शन।" },
  { ...photos.deepDaan, title: "दीपदान", text: "नदी तट पर दीप अर्पित करने की परंपरा।" },
];

const needs = [
  { n: "01", title: "कैसे पहुंचें", text: "हवाई, रेल, सड़क, पार्क एंड राइड और पैदल मार्ग।", href: "/how-to-reach" },
  { n: "02", title: "स्नान तिथियां", text: "ध्वजारोहण, अमृत स्नान और ध्वजावतरण।", href: "/snan-calendar" },
  { n: "03", title: "सुरक्षा", text: "भीड़, घाट, मानसून और क्या साथ रखें।", href: "/safety" },
  { n: "04", title: "आपात नंबर", text: "112, एम्बुलेंस 108 और अग्निशमन 101।", href: "/safety" },
  { n: "05", title: "गंगाजल", text: "सील बंद बोतलें घर मंगवाएं।", href: "/gangajal" },
  { n: "06", title: "यात्रा गाइड", text: "हमारा अपना स्थानीय गाइड साथ चलेगा।", href: "/yatra-guide-booking" },
];

const darshan = [
  {
    kicker: "॥ ॐ नमः शिवाय ॥",
    title: "त्र्यंबकेश्वर ज्योतिर्लिंग",
    text: "बारह ज्योतिर्लिंगों में से एक। कुशावर्त यहीं गोदावरी का पवित्र उद्गम माना जाता है। शैव अखाड़ों का स्नान इसी क्षेत्र में है।",
    href: "/kumbh-kya-hai",
    cta: "कुंभ परिचय",
    photo: photos.trimbak,
  },
  {
    kicker: "॥ जय श्री राम ॥",
    title: "पंचवटी और रामकुंड",
    text: "भगवान राम, सीता और लक्ष्मण के वनवास से जुड़ा क्षेत्र। वैष्णव अखाड़े रामतीर्थ पर स्नान करते हैं।",
    href: "/kumbh-guide",
    cta: "यात्रा जानकारी",
    photo: photos.ramkund,
  },
  {
    kicker: "॥ हमारी सेवा ॥",
    title: "गाइड, पंडित और गंगाजल",
    text: "यात्रा पर हमारा अपना गाइड साथ चलेगा। तीर्थ पंडित बुक करें और सील बंद गंगाजल घर मंगवाएं।",
    href: "/yatra-guide-booking",
    cta: "गाइड बुक करें",
    photo: photos.panditAarti,
  },
];

const travel = [
  { title: "हवाई मार्ग", text: "नाशिक ओझर, मुंबई और पुणे। अमृत स्नान से एक दिन पहले पहुंचें।", href: "/how-to-reach" },
  { title: "रेल मार्ग", text: "मुख्य स्टेशन नाशिक रोड है। मेले में भीड़ अधिक रहती है।", href: "/how-to-reach" },
  { title: "सड़क मार्ग", text: "मुंबई, पुणे, धुले और संभाजीनगर। घाट के पास वाहन नहीं जाते।", href: "/how-to-reach" },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: kumbhFaqs.slice(0, 6).map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />

      <HeroCarousel>
        <div className="mx-auto flex min-h-[92vh] max-w-4xl flex-col items-center justify-end px-4 pb-20 pt-28 text-center text-white">
          <p className="text-sm font-semibold tracking-[0.16em] text-[#ffe3c4]">॥ अनंत काल से बहती आस्था ॥</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">
            नाशिक–त्र्यंबकेश्वर सिंहस्थ महाकुंभ मेला 2027
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/90">
            गोदावरी के तट पर आस्था और सेवा की यात्रा। रामतीर्थ, नाशिक और कुशावर्त, त्र्यंबकेश्वर।
          </p>
          <div className="mt-8 w-full max-w-xl">
            <p className="mb-3 text-sm text-[#ffe3c4]">पहला अमृत स्नान · 2 अगस्त 2027</p>
            <Countdown onDark />
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/snan-calendar" className="btn-primary !bg-white !text-[var(--maroon)]">
              स्नान कैलेंडर
            </Link>
            <Link href="/gangajal" className="btn-secondary !border-white/50 !bg-transparent !text-white">
              गंगाजल
            </Link>
            <Link href="/yatra-guide-booking" className="btn-secondary !border-white/50 !bg-transparent !text-white">
              गाइड बुक करें
            </Link>
          </div>
        </div>
      </HeroCarousel>

      <section id="yatra" className="section">
        <h2 className="text-3xl font-bold text-[var(--maroon)]">सबसे पहले क्या चाहिए</h2>
        <p className="mt-2 text-[var(--muted)]">यात्रा की जरूरी जानकारी और हमारी सेवा एक जगह।</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {needs.map((item) => (
            <Link key={item.n + item.href} href={item.href} className="card p-5 hover:border-[var(--saffron)]">
              <p className="text-sm font-bold text-[var(--saffron-dark)]">{item.n}</p>
              <h3 className="mt-2 text-xl font-bold text-[var(--maroon)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section pt-0">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="relative h-72 overflow-hidden rounded-[1.6rem] md:h-[380px]">
            <Image src={photos.ramkund.src} alt={photos.ramkund.alt} fill sizes="50vw" className="object-cover" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[var(--saffron-dark)]">कुंभ मेला क्या है?</p>
            <h2 className="mt-2 text-3xl font-bold text-[var(--maroon)]">दो पवित्र स्थलों वाला सिंहस्थ</h2>
            <p className="mt-4 leading-7 text-[var(--muted)]">
              नाशिक-त्र्यंबकेश्वर सिंहस्थ हर 12 वर्ष में एक बार होता है, जब बृहस्पति सिंह राशि में प्रवेश
              करते हैं। इसे द्वि-कुंभ भी कहते हैं, क्योंकि यह गोदावरी तट पर दो पवित्र स्थलों पर एक साथ
              होता है — नाशिक में रामतीर्थ और त्र्यंबकेश्वर में कुशावर्त। दोनों लगभग 28 किमी दूर हैं।
            </p>
            <Link href="/kumbh-kya-hai" className="btn-primary mt-6">
              पूरा परिचय पढ़ें
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[var(--maroon)] py-14 text-[#f8efe4]">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-sm font-semibold text-[#ffe3c4]">नाशिक कुंभ 2027</p>
          <h2 className="mt-2 text-3xl font-bold">अमृत स्नान की मुख्य तिथियां</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {snanDates
              .filter((item) => item.kind === "अमृत स्नान")
              .map((item) => (
                <article key={item.iso + item.place} className="rounded-2xl border border-white/15 bg-white/10 p-5">
                  <p className="text-sm text-[#ffe3c4]">{item.date}</p>
                  <h3 className="mt-2 text-xl font-bold">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#f0dcc8]">{item.place}</p>
                </article>
              ))}
          </div>
          <Link href="/snan-calendar" className="btn-primary mt-6 !bg-white !text-[var(--maroon)]">
            पूरी स्नान पत्रिका
          </Link>
        </div>
      </section>

      <section className="section">
        <h2 className="text-3xl font-bold text-[var(--maroon)]">संपूर्ण कुंभ दर्शन</h2>
        <p className="mt-2 max-w-3xl text-[var(--muted)]">
          यह द्वि-कुंभ है। वैष्णव परंपरा नाशिक के रामतीर्थ पर है और शैव परंपरा त्र्यंबकेश्वर के कुशावर्त पर।
        </p>
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {darshan.map((item) => (
            <article key={item.title} className="card overflow-hidden">
              <div className="relative h-56">
                <Image src={item.photo.src} alt={item.photo.alt} fill sizes="33vw" className="object-cover" />
              </div>
              <div className="p-5">
                <p className="text-sm font-semibold text-[var(--saffron-dark)]">{item.kicker}</p>
                <h3 className="mt-2 text-2xl font-bold text-[var(--maroon)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.text}</p>
                <Link href={item.href} className="mt-4 inline-block text-sm font-semibold text-[var(--saffron-dark)]">
                  {item.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section pt-0">
        <h2 className="text-3xl font-bold text-[var(--maroon)]">नाशिक और त्र्यंबकेश्वर ही क्यों</h2>
        <p className="mt-2 max-w-3xl text-[var(--muted)]">
          यह मेला 28 किमी दूर स्थित दो पवित्र स्थलों पर होता है। दोनों प्राचीन अखाड़ा परंपराओं से जुड़े हैं।
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <article className="card overflow-hidden">
            <div className="relative h-56">
              <Image src={photos.kumbhSnan.src} alt={photos.kumbhSnan.alt} fill sizes="50vw" className="object-cover" />
            </div>
            <div className="p-6">
              <p className="text-sm font-semibold text-[var(--saffron-dark)]">नाशिक · पंचवटी</p>
              <h3 className="mt-1 text-2xl font-bold text-[var(--maroon)]">रामतीर्थ</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                भगवान राम से जुड़ा पंचवटी का पवित्र कुंड। वैष्णव अखाड़े यहीं स्नान करते हैं।
              </p>
            </div>
          </article>
          <article className="card overflow-hidden">
            <div className="relative h-56">
              <Image src={photos.trimbak.src} alt={photos.trimbak.alt} fill sizes="50vw" className="object-cover" />
            </div>
            <div className="p-6">
              <p className="text-sm font-semibold text-[var(--saffron-dark)]">त्र्यंबकेश्वर · ब्रह्मगिरि</p>
              <h3 className="mt-1 text-2xl font-bold text-[var(--maroon)]">कुशावर्त तीर्थ</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                त्र्यंबकेश्वर में गोदावरी का पवित्र उद्गम। शैव अखाड़े यहीं स्नान करते हैं।
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="section pt-0">
        <h2 className="text-3xl font-bold text-[var(--maroon)]">घाट, मंदिर और पवित्र स्थल</h2>
        <p className="mt-2 text-[var(--muted)]">
          प्राचीन मंदिर, पवित्र घाट और आध्यात्मिक स्थल, जो नाशिक-त्र्यंबकेश्वर तीर्थयात्रा का भूगोल बनाते हैं।
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {places.map((place) => (
            <article key={place.title} className="card overflow-hidden">
              <div className="relative h-48">
                <Image src={place.src} alt={place.alt} fill sizes="33vw" className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-[var(--maroon)]">{place.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{place.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section pt-0">
        <h2 className="text-3xl font-bold text-[var(--maroon)]">कुंभ तक पहुंचने का आसान रास्ता</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {travel.map((item) => (
            <Link key={item.title} href={item.href} className="card p-6 hover:border-[var(--saffron)]">
              <h3 className="text-xl font-bold text-[var(--maroon)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.text}</p>
            </Link>
          ))}
        </div>
        <article className="card mt-4 p-6">
          <h3 className="text-xl font-bold text-[var(--maroon)]">पार्क एंड राइड और आपात संपर्क</h3>
          <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
            स्नान वाले दिन गाड़ी बाहरी पार्किंग में रखें, शटल लें और घाट पैदल जाएं। आपात: {emergencyNumbers[0][1]}।
            एम्बुलेंस {emergencyNumbers[1][1]}, अग्निशमन {emergencyNumbers[2][1]}।
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/how-to-reach" className="btn-primary">
              मार्ग देखें
            </Link>
            <Link href="/safety" className="btn-secondary">
              सुरक्षा नियम
            </Link>
          </div>
        </article>
      </section>

      <section className="section pt-0">
        <div className="overflow-hidden rounded-[1.6rem] bg-[linear-gradient(135deg,#7a1f1f,#e36a12)] p-8 text-white md:p-10">
          <p className="text-sm text-[#ffe3c4]">पवित्र संग्रह</p>
          <h2 className="mt-2 text-3xl font-bold">गंगाजल, पंडित, गाइड और कुंभ किट</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#ffeede]">
            घर बैठे गंगाजल मंगवाएं। नाशिक-त्र्यंबकेश्वर यात्रा के लिए अपना गाइड और तीर्थ पंडित बुक करें।
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/gangajal" className="btn-primary !bg-white !text-[var(--maroon)]">
              गंगाजल देखें
            </Link>
            <Link href="/pandit-booking" className="btn-secondary !border-white/40 !bg-transparent !text-white">
              पंडित बुकिंग
            </Link>
            <Link href="/kumbh-kit" className="btn-secondary !border-white/40 !bg-transparent !text-white">
              कुंभ किट
            </Link>
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-[var(--maroon)]">गंगाजल</h2>
            <p className="mt-2 text-[var(--muted)]">पूजा, अभिषेक और कुंभ संकल्प के लिए सील पैक।</p>
          </div>
          <Link href="/gangajal" className="text-sm font-semibold text-[var(--saffron-dark)]">
            सभी देखें
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {gangajal.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="section pt-0">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-[var(--maroon)]">यात्रा गाइड</h2>
            <p className="mt-2 text-[var(--muted)]">हमारा अपना स्थानीय गाइड घाट, स्नान और दर्शन में साथ चलेगा।</p>
          </div>
          <Link href="/yatra-guide-booking" className="text-sm font-semibold text-[var(--saffron-dark)]">
            सभी देखें
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {guideServices.slice(0, 3).map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="section pt-0">
        <h2 className="text-3xl font-bold text-[var(--maroon)]">पंडित सेवा</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {panditServices.slice(0, 3).map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="section pt-0">
        <h2 className="text-3xl font-bold text-[var(--maroon)]">कुंभ किट</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {kits.slice(0, 2).map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="section pt-0">
        <h2 className="text-3xl font-bold text-[var(--maroon)]">अक्सर पूछे जाने वाले सवाल</h2>
        <div className="mt-5 grid gap-4">
          {kumbhFaqs.slice(0, 6).map((item) => (
            <article key={item.q} className="card p-5">
              <h3 className="font-bold">{item.q}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.a}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-[var(--muted)]">
          और उत्तर{" "}
          <Link href="/faqs" className="font-semibold text-[var(--saffron-dark)]">
            सामान्य प्रश्न
          </Link>{" "}
          पेज पर हैं। आधिकारिक सूचना:{" "}
          <a href={officialPortal} className="font-semibold text-[var(--saffron-dark)]" rel="noopener noreferrer" target="_blank">
            सिंहस्थ पोर्टल
          </a>
          । सेवा बुकिंग: {site.phoneDisplay}
        </p>
      </section>
    </>
  );
}
