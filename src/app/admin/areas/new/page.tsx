import type { Metadata } from 'next';
import { AreaForm } from '@/components/admin/area-form';
import { BackLink } from '@/components/dashboard/back-link';
import { getCities } from '@/lib/api';

export const metadata: Metadata = { title: 'Add service area' };

export default async function NewAreaPage() {
  const cities = await getCities();

  return (
    <>
      <BackLink href="/admin/areas">Service areas</BackLink>
      <h1 className="mt-4 mb-6 text-2xl sm:text-3xl">Add a service area</h1>
      <AreaForm cities={cities} />
    </>
  );
}
