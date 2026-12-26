import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product-detail";
import { gangajal } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return gangajal.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = gangajal.find((entry) => entry.slug === slug);
  if (!item) return {};
  return pageMeta({
    title: `${item.name} खरीदें | गंगाजल ऑनलाइन`,
    description: `${item.description} नाशिक कुंभ 2027 के लिए ${item.name} घर मंगवाएं।`,
    path: `/gangajal/${item.slug}`,
  });
}

export default async function GangajalProductPage({ params }: Props) {
  const { slug } = await params;
  const item = gangajal.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return <ProductDetail item={item} />;
}
