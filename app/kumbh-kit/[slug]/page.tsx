import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product-detail";
import { kits } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return kits.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = kits.find((entry) => entry.slug === slug);
  if (!item) return {};
  return pageMeta({
    title: `${item.name} | नाशिक कुंभ किट`,
    description: `${item.description} नाशिक कुंभ 2027 यात्रा के लिए ${item.name} ऑर्डर करें।`,
    path: `/kumbh-kit/${item.slug}`,
  });
}

export default async function KitProductPage({ params }: Props) {
  const { slug } = await params;
  const item = kits.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return <ProductDetail item={item} />;
}
