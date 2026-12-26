import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { emergencyNumbers, officialPortal } from "@/lib/kumbh";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "नाशिक कुंभ सुरक्षा दिशानिर्देश | भीड़, घाट और मानसून",
  description:
    "नाशिक कुंभ 2027 सुरक्षा: भीड़ में क्या करें, घाट पर स्नान नियम, मानसून सावधानी, क्या साथ रखें और आपात नंबर 112, 108, 101।",
  path: "/safety",
});

export default function SafetyPage() {
  return (
    <section className="section">
      <Breadcrumbs items={[{ href: "/safety", label: "सुरक्षा" }]} />
      <p className="text-sm font-semibold text-[var(--saffron-dark)]">यात्रा सुरक्षा</p>
      <h1 className="mt-2 text-4xl font-bold text-[var(--maroon)]">सुरक्षा दिशानिर्देश</h1>
      <p className="mt-3 max-w-3xl leading-7 text-[var(--muted)]">
        सिंहस्थ में लाखों श्रद्धालु एक साथ आते हैं। यात्रा पहले से तय करें, अधिकारियों के निर्देश मानें
        और अफवाह न फैलाएं। ताजा चेतावनी के लिए{" "}
        <a href={officialPortal} className="font-semibold text-[var(--saffron-dark)]" rel="noopener noreferrer" target="_blank">
          आधिकारिक पोर्टल
        </a>{" "}
        देखें।
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {emergencyNumbers.map(([label, number]) => (
          <article key={number} className="card p-5">
            <p className="text-sm text-[var(--muted)]">{label}</p>
            <p className="mt-1 text-3xl font-bold text-[var(--maroon)]">{number}</p>
          </article>
        ))}
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <article className="card p-6">
          <h2 className="text-2xl font-bold text-[var(--maroon)]">क्या साथ रखें</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--muted)]">
            <li>केवल 1-2 हल्के बैग। गहने और भारी सामान आवास पर छोड़ें।</li>
            <li>मूल फोटो पहचान पत्र और नियमित दवाइयां।</li>
            <li>रेनकोट, छोटी टॉर्च, पानी की बोतल और सूखे कपड़े।</li>
            <li>ORS, सैनिटाइजर और मास्क।</li>
            <li>बच्चों और बुजुर्गों की जेब में नाम, फोन और पता वाला कार्ड।</li>
          </ul>
        </article>
        <article className="card p-6">
          <h2 className="text-2xl font-bold text-[var(--maroon)]">भीड़ में</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--muted)]">
            <li>तय प्रवेश-निकास, बैरिकेड और कतार का पालन करें।</li>
            <li>परिवार के साथ मिलने की जगह पहले तय करें।</li>
            <li>रास्ते, पुल, घाट की सीढ़ी या बैरिकेड के पास न रुकें।</li>
            <li>भीड़ धक्का दे तो शांत रहें, हाथ छाती के सामने रखें और बगल से निकलें।</li>
            <li>अखाड़ा शोभायात्रा को रास्ता दें।</li>
          </ul>
        </article>
        <article className="card p-6">
          <h2 className="text-2xl font-bold text-[var(--maroon)]">घाट पर</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--muted)]">
            <li>केवल आधिकारिक सूची वाले घाट पर, दिन के उजाले में स्नान करें।</li>
            <li>गहरे या तेज बहाव में न जाएं। डुबकी जल्दी लगाकर आगे बढ़ें।</li>
            <li>पानी के पास बच्चों का हाथ पकड़े रहें।</li>
            <li>घाट बंद हो या जलस्तर ऊंचा हो तो नदी में न उतरें।</li>
            <li>गोदावरी में साबुन, शैम्पू या डिटर्जेंट न डालें।</li>
          </ul>
        </article>
        <article className="card p-6">
          <h2 className="text-2xl font-bold text-[var(--maroon)]">मानसून और स्वास्थ्य</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[var(--muted)]">
            <li>पहाड़ियों में बारिश या बांध से पानी छूटने पर गोदावरी कुछ घंटों में बढ़ सकती है।</li>
            <li>ब्रह्मगिरि या अन्य पहाड़ियों पर रात, बारिश या अकेले न चढ़ें।</li>
            <li>पानी भरी सड़क पर न चलें, न गाड़ी चलाएं।</li>
            <li>केवल सुरक्षित पेयजल या सील बोतल पिएं। गरम पका भोजन लें।</li>
            <li>बुखार, उल्टी या दस्त हो तो भीड़ में न जाएं, नजदीकी चिकित्सा केंद्र जाएं।</li>
          </ul>
        </article>
      </div>

      <article className="card mt-5 p-6">
        <h2 className="text-2xl font-bold text-[var(--maroon)]">धोखाधड़ी से बचें</h2>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          मदद केवल वर्दीधारी पुलिस, पहचान पत्र वाले अधिकारी और स्वयंसेवक से लें। दर्शन, पास या आवास के
          लिए पैसे मांगने वाले कॉल या फर्जी वेबसाइट से सावधान रहें। फोन और पैसे अंदर की जेब में रखें।
          हमारी सेवा बुकिंग के लिए{" "}
          <Link href="/contact" className="font-semibold text-[var(--saffron-dark)]">
            संपर्क पेज
          </Link>{" "}
          देखें।
        </p>
      </article>
    </section>
  );
}
