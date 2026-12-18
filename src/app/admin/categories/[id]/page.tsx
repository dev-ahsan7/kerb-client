import type { Metadata } from 'next';
import { CategoryForm } from '@/components/admin/category-form';
import { BackLink } from '@/components/dashboard/back-link';
import { ConfirmButton } from '@/components/dashboard/confirm-button';
import { getAdminCategory } from '@/lib/api';

export const metadata: Metadata = { title: 'Edit category' };

export default async function EditCategoryPage({ params }: PageProps<'/admin/categories/[id]'>) {
  const { id } = await params;
  const category = await getAdminCategory(id);

  return (
    <>
      <BackLink href="/admin/categories">Categories</BackLink>
      <h1 className="mt-4 mb-6 text-2xl break-words sm:text-3xl">{category.name}</h1>
      <CategoryForm category={category}>
        <section className="rounded-[2rem] bg-card p-5 sm:p-6">
          {category.requests > 0 ? (
            <>
              <h2 className="text-lg">
                Used in {category.requests} {category.requests === 1 ? 'request' : 'requests'}
              </h2>
              <p className="mt-2 leading-7 text-muted-foreground">
                They keep the name and price they were booked with. A used category cannot be
                deleted, only turned off.
              </p>
            </>
          ) : (
            <>
              <h2 className="text-lg">Not used yet</h2>
              <p className="mt-2 mb-5 leading-7 text-muted-foreground">
                No request has this category, so you can delete it.
              </p>
              <ConfirmButton
                label="Delete category"
                title="Delete this category?"
                text={`${category.name} will be gone from the website. You cannot undo this.`}
                method="DELETE"
                path={`/admin/categories/${category._id}`}
                successMessage="The category is deleted."
                nextPage="/admin/categories"
              />
            </>
          )}
        </section>
      </CategoryForm>
    </>
  );
}
