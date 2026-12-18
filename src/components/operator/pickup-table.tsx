import Link from 'next/link';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { formatDayName, formatShortDate, formatSlot, formatWeight } from '@/lib/format';
import { getPickupDate, getWeight } from '@/lib/requests';
import type { CollectionRequest } from '@/lib/types';

const headStyle = 'px-2 pt-2 pb-4 font-normal xl:px-4';
const cellStyle = 'min-w-0 align-top md:px-2 md:py-4 xl:px-4';
const noteStyle = 'mt-0.5 block text-sm text-muted-foreground';

// What the operator does next
const nextSteps: Record<string, string> = {
  APPROVED: 'Confirm the time',
  SCHEDULED: 'Collect the waste',
  COLLECTED: 'Confirm the weight',
  AWAITING_PAYMENT: 'Customer pays next',
  PAID: 'Sort the waste',
};

// A table, only on phones every row becomes a card
export function PickupTable({ requests }: { requests: CollectionRequest[] }) {
  return (
    <div className="rounded-[2rem] bg-card p-2 md:p-4">
      <table className="w-full text-[0.95rem] max-md:block">
        <thead className="max-md:sr-only">
          <tr className="text-left text-sm text-muted-foreground">
            <th className={headStyle}>Request</th>
            <th className={headStyle}>Customer</th>
            <th className={headStyle}>Pickup</th>
            <th className={headStyle}>Status</th>
          </tr>
        </thead>
        <tbody className="max-md:block">
          {requests.map((request) => (
            <tr
              key={request._id}
              className="relative border-t transition-colors duration-300 hover:bg-muted max-md:grid max-md:gap-y-3 max-md:p-4 max-md:first:border-t-0"
            >
              <td className={`${cellStyle} max-md:order-4`}>
                {/* The link covers the whole row */}
                <Link
                  href={`/operator/requests/${request._id}`}
                  className="font-medium whitespace-nowrap outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
                >
                  {request.requestNumber}
                </Link>
                <span className={noteStyle}>
                  {request.items.map((item) => item.name).join(', ')},{' '}
                  <span className="whitespace-nowrap">
                    {request.collectionDate ? '' : 'about '}
                    {formatWeight(getWeight(request))}
                  </span>
                </span>
              </td>
              <td className={`${cellStyle} max-md:order-3`}>
                <span className="block break-words">{request.customer.name}</span>
                <span className={`${noteStyle} break-words`}>
                  {request.address}, {request.areaName}, {request.city}
                </span>
              </td>
              <td className={`${cellStyle} whitespace-nowrap max-md:order-2`}>
                <span className="max-md:text-xl max-md:tracking-[-0.03em]">
                  {formatDayName(getPickupDate(request))}
                </span>
                <span className={noteStyle}>
                  {formatSlot(request.scheduledSlot ?? request.timeSlot)}
                </span>
                {request.scheduledDate && request.scheduledDate !== request.preferredDate && (
                  <span className={noteStyle}>
                    Customer asked for {formatShortDate(request.preferredDate)}
                  </span>
                )}
              </td>
              <td
                className={`${cellStyle} whitespace-nowrap max-md:order-1 max-md:flex max-md:flex-wrap max-md:items-center max-md:gap-x-3`}
              >
                <StatusBadge status={request.status} />
                <span className={`${noteStyle} empty:hidden md:mt-2`}>
                  {nextSteps[request.status]}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
