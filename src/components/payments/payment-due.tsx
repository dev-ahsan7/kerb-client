import Link from 'next/link';
import { PayButton } from '@/components/payments/pay-button';
import { formatPrice, formatWeight } from '@/lib/format';
import { getWeight } from '@/lib/requests';
import type { CollectionRequest } from '@/lib/types';

// A collected request that still has to be paid
export function PaymentDue({ request }: { request: CollectionRequest }) {
  return (
    <section className="flex flex-wrap items-end justify-between gap-6 rounded-[2rem] bg-signal p-5 text-forest sm:p-8">
      <div>
        <h2 className="text-4xl leading-[1.05] sm:text-5xl">
          {formatPrice(request.finalFee ?? 0)} to pay
        </h2>
        <p className="mt-3 text-lg">
          {formatWeight(getWeight(request))} of{' '}
          {request.items.map((item) => item.name).join(', ')},{' '}
          <Link
            href={`/dashboard/requests/${request._id}`}
            className="rounded-sm underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {request.requestNumber}
          </Link>
        </p>
      </div>
      <PayButton requestId={request._id} paymentStatus={request.paymentStatus} />
    </section>
  );
}
