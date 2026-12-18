import Link from 'next/link';
import { OperatorAvatar } from '@/components/admin/operator-avatar';
import { StatusBadge } from '@/components/dashboard/status-badge';
import type { Operator } from '@/lib/types';

const headStyle = 'px-2 pt-2 pb-4 font-normal xl:px-4';
const cellStyle = 'min-w-0 md:px-2 md:py-4 xl:px-4';

// A table, only on phones every row becomes a card
export function OperatorTable({ operators }: { operators: Operator[] }) {
  return (
    <div className="rounded-[2rem] bg-card p-2 md:p-4">
      <table className="w-full text-[0.95rem] max-md:block">
        <thead className="max-md:sr-only">
          <tr className="text-left text-sm text-muted-foreground">
            <th className={headStyle}>Operator</th>
            <th className={`${headStyle} max-xl:hidden`}>Phone</th>
            <th className={headStyle}>Open</th>
            <th className={headStyle}>Completed</th>
            <th className={headStyle}>Status</th>
          </tr>
        </thead>
        <tbody className="max-md:block">
          {operators.map((operator) => (
            <tr
              key={operator._id}
              className="relative border-t transition-colors duration-300 hover:bg-muted max-md:grid max-md:grid-cols-[1fr_auto] max-md:items-center max-md:gap-x-4 max-md:gap-y-3 max-md:p-4 max-md:first:border-t-0"
            >
              <td className={`${cellStyle} max-md:col-span-2`}>
                <div className="flex items-center gap-3.5">
                  <OperatorAvatar name={operator.name} image={operator.image} className="size-12 text-lg" />
                  <div className="min-w-0 md:max-w-56 xl:max-w-72">
                    {/* The link covers the whole row */}
                    <Link
                      href={`/admin/operators/${operator._id}`}
                      className="block truncate font-medium outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
                    >
                      {operator.name}
                    </Link>
                    <p className="mt-0.5 truncate text-sm text-muted-foreground">
                      {operator.email}
                    </p>
                  </div>
                </div>
              </td>
              <td className={`${cellStyle} whitespace-nowrap max-xl:hidden`}>{operator.phone}</td>
              <td className={`${cellStyle} tabular-nums max-md:text-sm`}>
                {operator.open}
                <span className="text-muted-foreground md:hidden">
                  {' '}
                  open, {operator.completed} completed
                </span>
              </td>
              <td className={`${cellStyle} tabular-nums max-md:hidden`}>{operator.completed}</td>
              <td className={`${cellStyle} max-md:text-right`}>
                <StatusBadge status={operator.isActive === false ? 'INACTIVE' : 'ACTIVE'} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
