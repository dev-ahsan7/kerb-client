import { StatusBadge } from '@/components/dashboard/status-badge';
import { formatDateTime, formatPrice, formatWeight } from '@/lib/format';
import type { Payment } from '@/lib/types';

// A paper slip with the real weight of every waste type
export function Receipt({ payment }: { payment: Payment }) {
  const isPaid = payment.status === 'PAID';
  const { method } = payment;
  const rows = [
    {
      label: isPaid ? 'Paid on' : 'Started on',
      value: formatDateTime(payment.paidAt ?? payment.createdAt),
    },
    { label: 'Card', value: method && method[0].toUpperCase() + method.slice(1) },
    { label: 'Request', value: payment.requestNumber },
    { label: 'Transaction ID', value: payment.transactionId },
    { label: 'What happened', value: payment.failReason },
  ].filter((row) => row.value);

  return (
    <div className="receipt rounded-t-lg bg-card px-5 pt-6 pb-9 text-foreground sm:px-7">
      <div className="flex items-center justify-between">
        <p className="text-2xl tracking-[-0.03em]">{isPaid ? 'Receipt' : 'Bill'}</p>
        <StatusBadge status={payment.status} />
      </div>
      <ul className="mt-6 space-y-3 border-t-2 border-dashed pt-5">
        {payment.items.map((item) => (
          <li key={item._id} className="flex justify-between gap-4">
            <div>
              <p>{item.name}</p>
              <p className="text-sm text-muted-foreground tabular-nums">
                {formatWeight(item.actualWeight ?? 0)} × {formatPrice(item.pricePerKg)}
              </p>
            </div>
            <p className="tabular-nums">
              {formatPrice((item.actualWeight ?? 0) * item.pricePerKg)}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-baseline justify-between border-t-2 border-dashed pt-5">
        <p>Total</p>
        <p className="text-4xl tracking-[-0.04em]">{formatPrice(payment.amount)}</p>
      </div>
      <dl className="mt-5 space-y-2 border-t-2 border-dashed pt-5 text-sm">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-3">
            <dt className="shrink-0 text-muted-foreground">{row.label}</dt>
            <dd className="min-w-0 text-right tracking-tight wrap-anywhere">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
