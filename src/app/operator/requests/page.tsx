import type { Metadata } from 'next';
import Link from 'next/link';
import { ListFilters } from '@/components/dashboard/list-filters';
import { PageHeader } from '@/components/dashboard/page-header';
import { Pagination } from '@/components/dashboard/pagination';
import { PickupTable } from '@/components/operator/pickup-table';
import { Button } from '@/components/ui/button';
import { getOperatorRequests } from '@/lib/api';
import { getQuery } from '@/lib/get-query';
import { requestStatuses } from '@/lib/requests';

export const metadata: Metadata = { title: 'Requests' };

export default async function OperatorRequestsPage({
  searchParams,
}: PageProps<'/operator/requests'>) {
  const params = await searchParams;
  const { requests, byStatus, page, totalPages } = await getOperatorRequests(getQuery(params));
  const isFiltered = Boolean(params.search || params.status);

  return (
    <>
      <PageHeader title="Requests" />

      <ListFilters
        statuses={requestStatuses}
        byStatus={byStatus}
        searchLabel="Number, name or address"
        sortBy="pickup"
        firstSort="To do first"
      >
        {requests.length === 0 ? (
          <div className="rounded-[2rem] bg-card px-6 py-16 text-center">
            <h2 className="text-2xl">{isFiltered ? 'Nothing matches' : 'No requests yet'}</h2>
            <p className="mt-3 text-muted-foreground">
              {isFiltered
                ? 'Try another word or another status.'
                : 'Requests show here when the admin gives them to you.'}
            </p>
            {isFiltered && (
              <Button
                variant="outline"
                className="mt-6"
                render={<Link href="/operator/requests" />}
                nativeButton={false}
              >
                Show all requests
              </Button>
            )}
          </div>
        ) : (
          <>
            <PickupTable requests={requests} />
            <Pagination page={page} totalPages={totalPages} />
          </>
        )}
      </ListFilters>
    </>
  );
}
