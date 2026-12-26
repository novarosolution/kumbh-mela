import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product-detail";
import { panditServices } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return panditServices.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = panditServices.find((entry) => entry.slug === slug);
  if (!item) return {};
  return pageMeta({
    title: `${item.name} | नाशिक पंडित बुकिंग`,
    description: `${item.description} नाशिक-त्र्यंबकेश्वर कुंभ 2027 के लिए ${item.name} बुक करें।`,
    path: `/pandit-booking/${item.slug}`,
  });
}

export default async function PanditProductPage({ params }: Props) {
  const { slug } = await params;
  const item = panditServices.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return <ProductDetail item={item} />;
}
