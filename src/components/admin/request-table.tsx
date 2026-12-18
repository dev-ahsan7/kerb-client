import Link from 'next/link';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { formatPrice, formatShortDate, formatStatus } from '@/lib/format';
import { getPickupDate } from '@/lib/requests';
import type { CollectionRequest } from '@/lib/types';

const headStyle = 'px-2 pt-2 pb-4 font-normal xl:px-4';
const cellStyle = 'min-w-0 md:px-2 md:py-4 xl:px-4';

type RequestTableProps = {
  requests: CollectionRequest[];
  // Not needed on the page of one operator
  hideOperator?: boolean;
};

// A table, only on phones every row becomes a card
export function RequestTable({ requests, hideOperator = false }: RequestTableProps) {
  return (
    <div className="rounded-[2rem] bg-card p-2 md:p-4">
      <table className="w-full text-[0.95rem] max-md:block">
        <thead className="max-md:sr-only">
          <tr className="text-left text-sm text-muted-foreground">
            <th className={headStyle}>Request</th>
            <th className={headStyle}>Customer</th>
            <th className={headStyle}>Pickup</th>
            {!hideOperator && <th className={`${headStyle} max-xl:hidden`}>Operator</th>}
            <th className={headStyle}>Fee</th>
            <th className={headStyle}>Status</th>
          </tr>
        </thead>
        <tbody className="max-md:block">
          {requests.map((request) => (
            <tr
              key={request._id}
              className="relative border-t transition-colors duration-300 hover:bg-muted max-md:grid max-md:grid-cols-[1fr_auto] max-md:gap-x-4 max-md:gap-y-3 max-md:p-4 max-md:first:border-t-0"
            >
              <td className={cellStyle}>
                {/* The link covers the whole row */}
                <Link
                  href={`/admin/requests/${request._id}`}
                  className="font-medium outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
                >
                  {request.requestNumber}
                </Link>
                <span className="mt-0.5 block text-sm text-muted-foreground">
                  Sent {formatShortDate(request.createdAt)}
                </span>
              </td>
              <td className={`${cellStyle} max-md:order-1 max-md:col-span-2 md:max-w-36 xl:max-w-48`}>
                <span className="block truncate">{request.customer.name}</span>
                <span className="mt-0.5 block truncate text-sm text-muted-foreground">
                  {request.areaName}, {request.city}
                </span>
              </td>
              <td className={`${cellStyle} whitespace-nowrap max-md:order-2 max-md:text-sm`}>
                <span className="text-muted-foreground md:hidden">Pickup </span>
                {formatShortDate(getPickupDate(request))}
              </td>
              {!hideOperator && (
                <td className={`${cellStyle} max-w-40 truncate max-xl:hidden`}>
                  {request.operator?.name ?? (
                    <span className="text-muted-foreground">Not assigned</span>
                  )}
                </td>
              )}
              <td className={`${cellStyle} max-md:order-3 max-md:flex max-md:justify-end max-md:gap-2 max-md:text-sm`}>
                <span className="tabular-nums">
                  {formatPrice(request.finalFee ?? request.estimatedFee)}
                </span>
                <span className="text-sm text-muted-foreground md:mt-0.5 md:block">
                  {formatStatus(request.paymentStatus)}
                </span>
              </td>
              <td className={`${cellStyle} max-md:text-right`}>
                <StatusBadge status={request.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
