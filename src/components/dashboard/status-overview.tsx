import { formatStatus } from '@/lib/format';
import { requestStatuses } from '@/lib/requests';
import type { StatusCount } from '@/lib/types';

type StatusOverviewProps = { byStatus: StatusCount[]; total: number; emptyText: string };

export function StatusOverview({ byStatus, total, emptyText }: StatusOverviewProps) {
  const rows = requestStatuses.flatMap((status) =>
    byStatus.filter((item) => item.status === status),
  );

  return (
    <section className="rounded-[2rem] bg-card p-5 sm:p-8">
      <h2 className="text-2xl">Request status</h2>
      {rows.length === 0 && (
        <p className="mt-4 text-muted-foreground">{emptyText}</p>
      )}
      <ul className="mt-6 grid gap-x-8 gap-y-4.5 empty:hidden md:grid-cols-2 xl:grid-cols-1">
        {rows.map((item) => (
          <li key={item.status}>
            <div className="flex justify-between text-[0.95rem]">
              <span>{formatStatus(item.status)}</span>
              <span className="tabular-nums">{item.count}</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-muted">
              <div
                className="h-full min-w-2 rounded-full bg-primary"
                style={{ width: `${(item.count / total) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
