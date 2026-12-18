import type { Metadata } from 'next';
import { CenterForm } from '@/components/admin/center-form';
import { BackLink } from '@/components/dashboard/back-link';

export const metadata: Metadata = { title: 'Add recycling center' };

export default function NewCenterPage() {
  return (
    <div className="max-w-3xl">
      <BackLink href="/admin/recycling-centers">Recycling centers</BackLink>
      <h1 className="mt-4 mb-6 text-2xl sm:text-3xl">Add a recycling center</h1>
      <CenterForm />
    </div>
  );
}
