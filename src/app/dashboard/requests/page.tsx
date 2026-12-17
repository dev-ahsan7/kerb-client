import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/page-header';
import { Pagination } from '@/components/dashboard/pagination';
import { RequestFilters } from '@/components/requests/request-filters';
import { RequestList } from '@/components/requests/request-list';
import { Button } from '@/components/ui/button';
import { getMyRequests } from '@/lib/api';
import { getQuery } from '@/lib/get-query';

export const metadata: Metadata = { title: 'My requests' };

export default async function MyRequestsPage({ searchParams }: PageProps<'/dashboard/requests'>) {
  const params = await searchParams;
  const { requests, byStatus, page, totalPages } = await getMyRequests(getQuery(params));
  const isFiltered = Boolean(params.search || params.status);

  if (requests.length === 0 && !isFiltered) {
    return (
      <div className="rounded-[2rem] bg-card px-6 py-20 text-center">
        <h1 className="text-4xl sm:text-5xl">No requests yet</h1>
        <p className="mx-auto mt-4 max-w-sm text-muted-foreground">
          Tell us what you have and when we should come. You can follow it here.
        </p>
        <Button
          size="lg"
          className="mt-8"
          render={<Link href="/dashboard/request-pickup" />}
          nativeButton={false}
        >
          Request Pickup
        </Button>
      </div>
    );
  }

  return (
    <>
      <PageHeader title="My requests">
        <Button
          size="lg"
          render={<Link href="/dashboard/request-pickup" />}
          nativeButton={false}
        >
          Request Pickup
          <ArrowRight
            className="transition-transform duration-300 group-hover/button:translate-x-1"
            aria-hidden
          />
        </Button>
      </PageHeader>

      <RequestFilters byStatus={byStatus}>
        {requests.length === 0 ? (
          <div className="rounded-[2rem] bg-card px-6 py-16 text-center">
            <h2 className="text-2xl">Nothing matches</h2>
            <p className="mt-3 text-muted-foreground">Try another word or another status.</p>
            <Button
              variant="outline"
              className="mt-6"
              render={<Link href="/dashboard/requests" />}
              nativeButton={false}
            >
              Show all requests
            </Button>
          </div>
        ) : (
          <>
            <RequestList requests={requests} />
            <Pagination page={page} totalPages={totalPages} />
          </>
        )}
      </RequestFilters>
    </>
  );
}
