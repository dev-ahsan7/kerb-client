import type { Metadata } from 'next';
import { PageHeader } from '@/components/dashboard/page-header';
import { RequestForm } from '@/components/pickup/request-form';
import { getAreas, getCategories, getMe } from '@/lib/api';

export const metadata: Metadata = { title: 'Request a pickup' };

export default async function RequestPickupPage({
  searchParams,
}: PageProps<'/dashboard/request-pickup'>) {
  const [categories, areas, user, { category, area }] = await Promise.all([
    getCategories(),
    getAreas(),
    getMe(),
    searchParams,
  ]);

  if (categories.length === 0 || areas.length === 0) {
    return (
      <PageHeader
        title="Pickups are paused"
        text="We cannot take new requests right now. Please come back soon."
      />
    );
  }

  return (
    <RequestForm
      categories={categories}
      areas={areas}
      phone={user.phone ?? ''}
      startCategory={String(category)}
      startArea={String(area)}
    />
  );
}
