import { BuyerGuide, guideMetadata } from "@/components/consultancy/BuyerGuide";
import { guideParams } from "@/lib/buyer-guides";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = guideParams;

export async function generateMetadata({ params }: Props) {
  return guideMetadata("ar", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <BuyerGuide locale="ar" slug={(await params).slug} />;
}
