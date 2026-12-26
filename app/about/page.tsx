import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "नाशिक कुंभ सेवा के बारे में",
  description:
    "नाशिक कुंभ सेवा एक स्वतंत्र वेबसाइट है जो गंगाजल, पंडित बुकिंग, अपना यात्रा गाइड और कुंभ यात्रा किट उपलब्ध कराती है।",
  path: "/about",
});

export default function AboutPage() {
  return (
    <section className="section max-w-3xl">
      <Breadcrumbs items={[{ href: "/about", label: "हमारे बारे में" }]} />
      <h1 className="text-4xl font-bold text-[var(--maroon)]">हमारे बारे में</h1>
      <p className="mt-4 leading-7 text-[var(--muted)]">
        नाशिक कुंभ सेवा यात्रियों और घर बैठे श्रद्धालुओं के लिए बनाई गई है। यहां से गंगाजल मंगवाया जा
        सकता है, पंडित बुक किया जा सकता है, यात्रा पर हमारा अपना गाइड साथ चल सकता है, और कुंभ यात्रा
        की किट ली जा सकती है।
      </p>
      <p className="mt-4 leading-7 text-[var(--muted)]">
        यह वेबसाइट महाराष्ट्र शासन, नाशिक-त्र्यंबकेश्वर कुंभ मेला प्राधिकरण या किसी मंदिर ट्रस्ट की
        आधिकारिक साइट नहीं है। सरकारी लोगो, नेताओं की तस्वीरें या आधिकारिक दावा यहां नहीं किया गया है।
      </p>
      <p className="mt-4 leading-7 text-[var(--muted)]">
        कुंभ की तिथि, मार्ग और सुरक्षा जानकारी आधिकारिक घोषणा पर आधारित है। अंतिम सूचना के लिए
        महाराष्ट्र शासन का सिंहस्थ पोर्टल देखें।
      </p>
      <p className="mt-4 leading-7 text-[var(--muted)]">
        अभी ऑर्डर व्हाट्सऐप पर लिए जाते हैं। डेटाबेस, स्टॉक और ऑनलाइन पेमेंट अगले चरण में जोड़े जाएंगे।
      </p>
    </section>
  );
}
