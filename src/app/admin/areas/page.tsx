import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { AreaList } from '@/components/admin/area-list';
import { ListFilters } from '@/components/dashboard/list-filters';
import { PageHeader } from '@/components/dashboard/page-header';
import { Pagination } from '@/components/dashboard/pagination';
import { Button } from '@/components/ui/button';
import { getAdminAreas } from '@/lib/api';
import { getQuery } from '@/lib/get-query';

export const metadata: Metadata = { title: 'Service areas' };

export default async function AdminAreasPage({ searchParams }: PageProps<'/admin/areas'>) {
  const params = await searchParams;
  const { areas, byStatus, page, totalPages } = await getAdminAreas(getQuery(params));
  const isFiltered = Boolean(params.search || params.status);

  return (
    <>
      <PageHeader title="Service areas">
        <Button size="lg" render={<Link href="/admin/areas/new" />} nativeButton={false}>
          <Plus aria-hidden />
          Add area
        </Button>
      </PageHeader>

      <ListFilters
        statuses={['ACTIVE', 'INACTIVE']}
        byStatus={byStatus}
        searchLabel="Area, city or road"
        sortBy="area"
      >
        {areas.length === 0 ? (
          <div className="rounded-[2rem] bg-card px-6 py-16 text-center">
            <h2 className="text-2xl">{isFiltered ? 'Nothing matches' : 'No service areas yet'}</h2>
            <p className="mt-3 text-muted-foreground">
              {isFiltered
                ? 'Try another word or another filter.'
                : 'Add the first one, so customers can request a pickup.'}
            </p>
            {isFiltered && (
              <Button
                variant="outline"
                className="mt-6"
                render={<Link href="/admin/areas" />}
                nativeButton={false}
              >
                Show all areas
              </Button>
            )}
          </div>
        ) : (
          <>
            <AreaList areas={areas} />
            <Pagination page={page} totalPages={totalPages} />
          </>
        )}
      </ListFilters>
    </>
  );
}
