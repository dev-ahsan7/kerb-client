import type { Metadata } from 'next';
import Link from 'next/link';
import { ListFilters } from '@/components/dashboard/list-filters';
import { PageHeader } from '@/components/dashboard/page-header';
import { Pagination } from '@/components/dashboard/pagination';
import { PaymentDue } from '@/components/payments/payment-due';
import { PaymentList } from '@/components/payments/payment-list';
import { Button } from '@/components/ui/button';
import { getMyPayments } from '@/lib/api';
import { formatPrice } from '@/lib/format';
import { getQuery } from '@/lib/get-query';

export const metadata: Metadata = { title: 'Payments' };

export default async function PaymentsPage({ searchParams }: PageProps<'/dashboard/payments'>) {
  const params = await searchParams;
  const { payments, byStatus, amountPaid, due, page, totalPages } = await getMyPayments(
    getQuery(params),
  );
  const isFiltered = Boolean(params.search || params.status);

  return (
    <>
      <PageHeader
        title="Payments"
        text={amountPaid > 0 ? `You have paid ${formatPrice(amountPaid)} so far.` : undefined}
      />

      {due.length > 0 && (
        <div className="mb-8 space-y-4">
          {due.map((request) => (
            <PaymentDue key={request._id} request={request} />
          ))}
        </div>
      )}

      {payments.length === 0 && !isFiltered ? (
        <div className="rounded-[2rem] bg-card px-6 py-16 text-center">
          <h2 className="text-2xl">No payments yet</h2>
          <p className="mx-auto mt-3 max-w-sm text-muted-foreground">
            You pay after we have collected and weighed your waste. Your receipts will show here.
          </p>
        </div>
      ) : (
        <ListFilters
          statuses={['PAID', 'PENDING', 'FAILED', 'CANCELLED']}
          byStatus={byStatus}
          searchLabel="Request number, transaction or card"
          sortBy="payment"
        >
          {payments.length === 0 ? (
            <div className="rounded-[2rem] bg-card px-6 py-16 text-center">
              <h2 className="text-2xl">Nothing matches</h2>
              <p className="mt-3 text-muted-foreground">Try another word or another status.</p>
              <Button
                variant="outline"
                className="mt-6"
                render={<Link href="/dashboard/payments" />}
                nativeButton={false}
              >
                Show all payments
              </Button>
            </div>
          ) : (
            <>
              <PaymentList payments={payments} />
              <Pagination page={page} totalPages={totalPages} />
            </>
          )}
        </ListFilters>
      )}
    </>
  );
}
