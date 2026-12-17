import { CreditCard } from 'lucide-react';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { PaymentDetails } from '@/components/payments/payment-details';
import { formatDateTime, formatPrice } from '@/lib/format';
import type { Payment } from '@/lib/types';

export function PaymentList({ payments }: { payments: Payment[] }) {
  return (
    <ul className="divide-y rounded-[2rem] bg-card px-5 sm:px-8">
      {payments.map((payment) => (
        <li
          key={payment._id}
          className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-4 py-5 xl:grid-cols-[1.2fr_1.3fr_7rem_6rem_auto] xl:gap-x-6"
        >
          <div className="flex min-w-0 items-center gap-4">
            <span
              className={`grid h-10 w-14 shrink-0 place-items-center rounded-xl max-sm:hidden ${
                payment.status === 'PAID' ? 'bg-forest text-signal' : 'bg-secondary'
              }`}
            >
              <CreditCard className="size-5" strokeWidth={1.6} aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="first-letter:uppercase">{payment.method ?? 'No card charged'}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {formatDateTime(payment.paidAt ?? payment.createdAt)}
              </p>
            </div>
          </div>
          <div className="min-w-0 max-xl:order-1 max-xl:col-span-2">
            <p>{payment.requestNumber}</p>
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {payment.transactionId ?? payment.failReason ?? 'Not finished yet'}
            </p>
          </div>
          <p className="text-right text-lg tabular-nums">{formatPrice(payment.amount)}</p>
          <div className="flex max-xl:order-2 xl:justify-end">
            <StatusBadge status={payment.status} />
          </div>
          <div className="max-xl:order-2">
            <PaymentDetails payment={payment} />
          </div>
        </li>
      ))}
    </ul>
  );
}
