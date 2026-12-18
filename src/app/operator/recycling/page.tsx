import type { Metadata } from 'next';
import Link from 'next/link';
import { ListFilters } from '@/components/dashboard/list-filters';
import { PageHeader } from '@/components/dashboard/page-header';
import { Pagination } from '@/components/dashboard/pagination';
import { RecyclingJob } from '@/components/operator/recycling-job';
import { Button } from '@/components/ui/button';
import { getActiveCenters, getRecyclingJobs } from '@/lib/api';
import { getQuery } from '@/lib/get-query';

export const metadata: Metadata = { title: 'Recycling' };

export default async function RecyclingPage({ searchParams }: PageProps<'/operator/recycling'>) {
  const params = await searchParams;
  const [{ requests, byStatus, page, totalPages }, centers] = await Promise.all([
    getRecyclingJobs(getQuery(params)),
    getActiveCenters(),
  ]);
  const isFiltered = Boolean(params.search || params.status);

  return (
    <>
      <PageHeader title="Recycling" text="Paid pickups are ready to sort." />

      <ListFilters
        statuses={['PAID', 'COMPLETED']}
        byStatus={byStatus}
        searchLabel="Number, name or address"
        sortBy="pickup"
        firstSort="To do first"
      >
        {requests.length === 0 ? (
          <div className="rounded-[2rem] bg-card px-6 py-16 text-center">
            <h2 className="text-2xl">{isFiltered ? 'Nothing matches' : 'Nothing to sort yet'}</h2>
            <p className="mt-3 text-muted-foreground">
              {isFiltered
                ? 'Try another word or another status.'
                : 'A pickup shows here when the customer has paid for it.'}
            </p>
            {isFiltered && (
              <Button
                variant="outline"
                className="mt-6"
                render={<Link href="/operator/recycling" />}
                nativeButton={false}
              >
                Show all pickups
              </Button>
            )}
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {requests.map((request, index) => (
                <RecyclingJob
                  key={request._id}
                  request={request}
                  centers={centers}
                  isFirst={index === 0}
                />
              ))}
            </div>
            <Pagination page={page} totalPages={totalPages} />
          </>
        )}
      </ListFilters>
    </>
  );
}
