import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCheck, ListChecks, Scale, Truck } from 'lucide-react';
import { OperatorAvatar } from '@/components/admin/operator-avatar';
import { OperatorMonths } from '@/components/admin/operator-months';
import { RecycledWaste } from '@/components/admin/recycled-waste';
import { RequestTable } from '@/components/admin/request-table';
import { BackLink } from '@/components/dashboard/back-link';
import { ListFilters } from '@/components/dashboard/list-filters';
import { Pagination } from '@/components/dashboard/pagination';
import { StatCard } from '@/components/dashboard/stat-card';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { Button } from '@/components/ui/button';
import { getAdminRequests, getOperator } from '@/lib/api';
import { formatWeight } from '@/lib/format';
import { getQuery } from '@/lib/get-query';
import { requestStatuses } from '@/lib/requests';

export const metadata: Metadata = { title: 'Operator details' };

const linkStyle =
  'rounded-sm break-all underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50';

export default async function OperatorPage({
  params,
  searchParams,
}: PageProps<'/admin/operators/[id]'>) {
  const { id } = await params;
  const query = getQuery({ ...(await searchParams), operator: id });
  const [operator, { requests, byStatus, page, totalPages }] = await Promise.all([
    getOperator(id),
    getAdminRequests(query),
  ]);

  return (
    <>
      <BackLink href="/admin/operators">Operators</BackLink>
      <div className="mt-4 mb-8 flex flex-wrap items-center gap-x-5 gap-y-4">
        <OperatorAvatar name={operator.name} image={operator.image} className="size-18 text-3xl" />
        <div className="min-w-0 flex-1 basis-56">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <h1 className="text-2xl wrap-anywhere sm:text-3xl">{operator.name}</h1>
            <StatusBadge status={operator.isActive === false ? 'INACTIVE' : 'ACTIVE'} />
          </div>
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[0.95rem] text-muted-foreground">
            <a href={`mailto:${operator.email}`} className={linkStyle}>
              {operator.email}
            </a>
            {operator.phone && (
              <a href={`tel:${operator.phone.replaceAll(' ', '')}`} className={linkStyle}>
                {operator.phone}
              </a>
            )}
          </p>
        </div>
        <Button
          variant="outline"
          size="lg"
          render={<Link href={`/admin/operators/${id}/edit`} />}
          nativeButton={false}
        >
          Edit operator
        </Button>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          <StatCard
            label="Open requests"
            value={operator.open}
            icon={Truck}
            className="bg-signal text-forest"
          />
          <StatCard label="All requests" value={operator.assigned} icon={ListChecks} />
          <StatCard label="Completed" value={operator.completed} icon={CheckCheck} />
          <StatCard label="Collected" value={formatWeight(Math.round(operator.collected))} icon={Scale} />
        </div>

        {operator.collected > 0 && (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[3fr_2fr]">
            <OperatorMonths monthly={operator.monthly} />
            <RecycledWaste
              collected={operator.collected}
              recycled={operator.recycled}
              notRecycled={operator.notRecycled}
            />
          </div>
        )}
      </div>

      <section className="mt-12">
        <h2 className="mb-5 text-2xl sm:text-3xl">Assigned requests</h2>
        {operator.assigned === 0 ? (
          <p className="rounded-[2rem] bg-card p-5 text-muted-foreground sm:p-8">
            No requests yet. You can choose this operator when you approve a request.
          </p>
        ) : (
          <ListFilters
            statuses={requestStatuses}
            byStatus={byStatus}
            searchLabel="Request number or customer"
            sortBy="request"
          >
            {requests.length === 0 ? (
              <p className="rounded-[2rem] bg-card px-6 py-12 text-center text-muted-foreground">
                Nothing matches. Try another word or another filter.
              </p>
            ) : (
              <>
                <RequestTable requests={requests} hideOperator />
                <Pagination page={page} totalPages={totalPages} />
              </>
            )}
          </ListFilters>
        )}
      </section>
    </>
  );
}
