import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { OperatorTable } from '@/components/admin/operator-table';
import { ListFilters } from '@/components/dashboard/list-filters';
import { PageHeader } from '@/components/dashboard/page-header';
import { Pagination } from '@/components/dashboard/pagination';
import { Button } from '@/components/ui/button';
import { getOperators } from '@/lib/api';
import { getQuery } from '@/lib/get-query';

export const metadata: Metadata = { title: 'Operators' };

export default async function OperatorsPage({ searchParams }: PageProps<'/admin/operators'>) {
  const params = await searchParams;
  const { operators, byStatus, page, totalPages } = await getOperators(getQuery(params));
  const isFiltered = Boolean(params.search || params.status);

  return (
    <>
      <PageHeader title="Operators">
        <Button size="lg" render={<Link href="/admin/operators/new" />} nativeButton={false}>
          <Plus aria-hidden />
          Add operator
        </Button>
      </PageHeader>

      <ListFilters
        statuses={['ACTIVE', 'INACTIVE']}
        byStatus={byStatus}
        searchLabel="Name, email or phone number"
        sortBy="operator"
      >
        {operators.length === 0 ? (
          <div className="rounded-[2rem] bg-card px-6 py-16 text-center">
            <h2 className="text-2xl">{isFiltered ? 'Nothing matches' : 'No operators yet'}</h2>
            <p className="mt-3 text-muted-foreground">
              {isFiltered
                ? 'Try another word or another filter.'
                : 'Add the first one, so someone can collect the waste.'}
            </p>
            {isFiltered && (
              <Button
                variant="outline"
                className="mt-6"
                render={<Link href="/admin/operators" />}
                nativeButton={false}
              >
                Show all operators
              </Button>
            )}
          </div>
        ) : (
          <>
            <OperatorTable operators={operators} />
            <Pagination page={page} totalPages={totalPages} />
          </>
        )}
      </ListFilters>
    </>
  );
}
