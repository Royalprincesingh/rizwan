import type { Metadata } from 'next';
import SinglePropertyPageClient from '@/components/SinglePropertyPageClient';
import { initialCmsDatabase } from '@/data/multiPropertyData';

export const dynamicParams = false;

export function generateStaticParams() {
  return initialCmsDatabase.properties.map((prop) => ({
    slug: prop.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const found = initialCmsDatabase.properties.find((p) => p.slug === slug);
  return {
    title: found
      ? `${found.shortName} (${found.branchArea}) | Hotel Riwaaz Inn, Lucknow`
      : 'Hotel Riwaaz Inn Property | Lucknow',
    description:
      found?.summary ||
      'Explore dedicated rooms, tariffs, amenities, gallery, contact number, and Google Map for this Hotel Riwaaz Inn property in Lucknow.',
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <SinglePropertyPageClient slug={slug} />;
}
