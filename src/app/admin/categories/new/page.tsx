import type { Metadata } from 'next';
import { CategoryForm } from '@/components/admin/category-form';
import { BackLink } from '@/components/dashboard/back-link';

export const metadata: Metadata = { title: 'Add category' };

export default function NewCategoryPage() {
  return (
    <>
      <BackLink href="/admin/categories">Categories</BackLink>
      <h1 className="mt-4 mb-6 text-2xl sm:text-3xl">Add a category</h1>
      <CategoryForm />
    </>
  );
}
