import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { CategoryTable } from '@/components/admin/category-table';
import { ListFilters } from '@/components/dashboard/list-filters';
import { PageHeader } from '@/components/dashboard/page-header';
import { Pagination } from '@/components/dashboard/pagination';
import { Button } from '@/components/ui/button';
import { getAdminCategories } from '@/lib/api';
import { getQuery } from '@/lib/get-query';

export const metadata: Metadata = { title: 'Categories' };

export default async function AdminCategoriesPage({
  searchParams,
}: PageProps<'/admin/categories'>) {
  const params = await searchParams;
  const { categories, byStatus, page, totalPages } = await getAdminCategories(getQuery(params));
  const isFiltered = Boolean(params.search || params.status);

  return (
    <>
      <PageHeader title="Categories">
        <Button size="lg" render={<Link href="/admin/categories/new" />} nativeButton={false}>
          <Plus aria-hidden />
          Add category
        </Button>
      </PageHeader>

      <ListFilters
        statuses={['ACTIVE', 'INACTIVE']}
        byStatus={byStatus}
        searchLabel="Category name"
        sortBy="category"
      >
        {categories.length === 0 ? (
          <div className="rounded-[2rem] bg-card px-6 py-16 text-center">
            <h2 className="text-2xl">{isFiltered ? 'Nothing matches' : 'No categories yet'}</h2>
            <p className="mt-3 text-muted-foreground">
              {isFiltered
                ? 'Try another word or another filter.'
                : 'Add the first one, so customers can request a pickup.'}
            </p>
            {isFiltered && (
              <Button
                variant="outline"
                className="mt-6"
                render={<Link href="/admin/categories" />}
                nativeButton={false}
              >
                Show all categories
              </Button>
            )}
          </div>
        ) : (
          <>
            <CategoryTable categories={categories} />
            <Pagination page={page} totalPages={totalPages} />
          </>
        )}
      </ListFilters>
    </>
  );
}
