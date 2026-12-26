import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product-detail";
import { guideServices } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guideServices.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = guideServices.find((entry) => entry.slug === slug);
  if (!item) return {};
  return pageMeta({
    title: `${item.name} | नाशिक कुंभ यात्रा गाइड`,
    description: `${item.description} नाशिक-त्र्यंबकेश्वर कुंभ 2027 के लिए ${item.name} बुक करें।`,
    path: `/yatra-guide-booking/${item.slug}`,
  });
}

export default async function GuideProductPage({ params }: Props) {
  const { slug } = await params;
  const item = guideServices.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return <ProductDetail item={item} />;
}
