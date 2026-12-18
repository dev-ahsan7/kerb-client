import type { Metadata } from 'next';
import { OperatorForm } from '@/components/admin/operator-form';
import { BackLink } from '@/components/dashboard/back-link';

export const metadata: Metadata = { title: 'Add operator' };

export default function NewOperatorPage() {
  return (
    <>
      <BackLink href="/admin/operators">Operators</BackLink>
      <h1 className="mt-4 mb-6 text-2xl sm:text-3xl">Add an operator</h1>
      <OperatorForm />
    </>
  );
}
