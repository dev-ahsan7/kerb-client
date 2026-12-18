import type { Metadata } from 'next';
import Link from 'next/link';
import { RequestTable } from '@/components/admin/request-table';
import { ListFilters } from '@/components/dashboard/list-filters';
import { PageHeader } from '@/components/dashboard/page-header';
import { Pagination } from '@/components/dashboard/pagination';
import { Button } from '@/components/ui/button';
import { getAdminRequests } from '@/lib/api';
import { getQuery } from '@/lib/get-query';
import { requestStatuses } from '@/lib/requests';

export const metadata: Metadata = { title: 'Requests' };

export default async function AdminRequestsPage({ searchParams }: PageProps<'/admin/requests'>) {
  const params = await searchParams;
  const { requests, byStatus, page, totalPages } = await getAdminRequests(getQuery(params));
  const isFiltered = Boolean(params.search || params.status || params.payment);

  return (
    <>
      <PageHeader title="Requests" />

      <ListFilters
        statuses={requestStatuses}
        byStatus={byStatus}
        searchLabel="Request number or customer"
        sortBy="request"
        paymentStatuses={['UNPAID', 'PENDING', 'PAID', 'FAILED']}
      >
        {requests.length === 0 ? (
          <div className="rounded-[2rem] bg-card px-6 py-16 text-center">
            <h2 className="text-2xl">{isFiltered ? 'Nothing matches' : 'No requests yet'}</h2>
            <p className="mt-3 text-muted-foreground">
              {isFiltered
                ? 'Try another word or another filter.'
                : 'New requests from customers will show here.'}
            </p>
            {isFiltered && (
              <Button
                variant="outline"
                className="mt-6"
                render={<Link href="/admin/requests" />}
                nativeButton={false}
              >
                Show all requests
              </Button>
            )}
          </div>
        ) : (
          <>
            <RequestTable requests={requests} />
            <Pagination page={page} totalPages={totalPages} />
          </>
        )}
      </ListFilters>
    </>
  );
}
