import Link from 'next/link';
import { StatusBadge } from '@/components/dashboard/status-badge';
import type { AdminArea } from '@/lib/types';

const headStyle = 'px-2 pt-2 pb-4 font-normal xl:px-4';
const cellStyle = 'min-w-0 md:px-2 md:py-4 xl:px-4';

// A table, only on phones every row becomes a card
export function AreaList({ areas }: { areas: AdminArea[] }) {
  return (
    <div className="rounded-[2rem] bg-card p-2 md:p-4">
      <table className="w-full text-[0.95rem] max-md:block">
        <thead className="max-md:sr-only">
          <tr className="text-left text-sm text-muted-foreground">
            <th className={headStyle}>Area</th>
            <th className={headStyle}>City</th>
            <th className={headStyle}>Requests</th>
            <th className={headStyle}>Status</th>
          </tr>
        </thead>
        <tbody className="max-md:block">
          {areas.map((area) => (
            <tr
              key={area._id}
              className="relative border-t transition-colors duration-300 hover:bg-muted max-md:grid max-md:grid-cols-[1fr_auto] max-md:items-center max-md:gap-x-4 max-md:gap-y-3 max-md:p-4 max-md:first:border-t-0"
            >
              <td className={`${cellStyle} max-md:col-span-2`}>
                {/* The link covers the whole row */}
                <Link
                  href={`/admin/areas/${area._id}`}
                  className="font-medium break-words outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
                >
                  {area.name}
                </Link>
                <p className="mt-0.5 line-clamp-2 max-w-md text-sm text-muted-foreground">
                  {area.description}
                </p>
              </td>
              <td className={`${cellStyle} break-words max-md:text-sm`}>
                {area.city}
                <span className="text-muted-foreground md:hidden">
                  , {area.requests} {area.requests === 1 ? 'request' : 'requests'}
                </span>
              </td>
              <td className={`${cellStyle} tabular-nums max-md:hidden`}>{area.requests}</td>
              <td className={`${cellStyle} max-md:text-right`}>
                <StatusBadge status={area.isActive ? 'ACTIVE' : 'INACTIVE'} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
