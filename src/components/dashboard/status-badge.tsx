import { formatStatus } from '@/lib/format';

const styles: Record<string, string> = {
  REQUESTED: 'bg-amber-100 text-amber-900',
  APPROVED: 'bg-sky-100 text-sky-900',
  SCHEDULED: 'bg-sky-100 text-sky-900',
  COLLECTED: 'bg-secondary text-foreground',
  AWAITING_PAYMENT: 'bg-amber-100 text-amber-900',
  PENDING: 'bg-amber-100 text-amber-900',
  PAID: 'bg-emerald-100 text-emerald-900',
  COMPLETED: 'bg-primary text-primary-foreground',
  REJECTED: 'bg-red-100 text-red-800',
  FAILED: 'bg-red-100 text-red-800',
  CANCELLED: 'bg-muted text-muted-foreground',
  ACTIVE: 'bg-emerald-100 text-emerald-900',
  INACTIVE: 'bg-muted text-muted-foreground',
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${styles[status]}`}
    >
      {formatStatus(status)}
    </span>
  );
}
