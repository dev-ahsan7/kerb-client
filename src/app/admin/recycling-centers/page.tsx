import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { CenterTable } from '@/components/admin/center-table';
import { ListFilters } from '@/components/dashboard/list-filters';
import { PageHeader } from '@/components/dashboard/page-header';
import { Pagination } from '@/components/dashboard/pagination';
import { Button } from '@/components/ui/button';
import { getCenters } from '@/lib/api';
import { getQuery } from '@/lib/get-query';

export const metadata: Metadata = { title: 'Recycling centers' };

export default async function CentersPage({ searchParams }: PageProps<'/admin/recycling-centers'>) {
  const params = await searchParams;
  const { centers, byStatus, page, totalPages } = await getCenters(getQuery(params));
  const isFiltered = Boolean(params.search || params.status);

  return (
    <>
      <PageHeader title="Recycling centers">
        <Button
          size="lg"
          render={<Link href="/admin/recycling-centers/new" />}
          nativeButton={false}
        >
          <Plus aria-hidden />
          Add center
        </Button>
      </PageHeader>

      <ListFilters
        statuses={['ACTIVE', 'INACTIVE']}
        byStatus={byStatus}
        searchLabel="Name or address"
        sortBy="center"
      >
        {centers.length === 0 ? (
          <div className="rounded-[2rem] bg-card px-6 py-16 text-center">
            <h2 className="text-2xl">
              {isFiltered ? 'Nothing matches' : 'No recycling centers yet'}
            </h2>
            <p className="mt-3 text-muted-foreground">
              {isFiltered
                ? 'Try another word or another filter.'
                : 'Add the first one, so operators can say where the waste went.'}
            </p>
            {isFiltered && (
              <Button
                variant="outline"
                className="mt-6"
                render={<Link href="/admin/recycling-centers" />}
                nativeButton={false}
              >
                Show all centers
              </Button>
            )}
          </div>
        ) : (
          <>
            <CenterTable centers={centers} />
            <Pagination page={page} totalPages={totalPages} />
          </>
        )}
      </ListFilters>
    </>
  );
}
