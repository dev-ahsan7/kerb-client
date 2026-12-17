import Link from 'next/link';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { formatMonth, formatPrice, formatWeight } from '@/lib/format';
import { beforeCollection, getPickupDate, getWeight, isStopped } from '@/lib/requests';
import type { CollectionRequest } from '@/lib/types';

const getFeeNote = (request: CollectionRequest) => {
  if (request.paymentStatus === 'PAID') return 'Paid';
  if (isStopped(request)) return 'Not charged';
  if (request.status === 'AWAITING_PAYMENT') return 'To pay';
  return request.finalFee === undefined ? 'Estimate' : 'Not final yet';
};

// "Wed" and "23" for the date tile
const getTile = (date: string) => ({
  weekday: new Date(date).toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'Asia/Dhaka' }),
  day: new Date(date).toLocaleDateString('en-GB', { day: 'numeric', timeZone: 'Asia/Dhaka' }),
});

export function RequestList({ requests }: { requests: CollectionRequest[] }) {
  const getMonth = (request: CollectionRequest) => formatMonth(getPickupDate(request));
  const months = [...new Set(requests.map(getMonth))];

  return (
    <div className="space-y-8">
      {months.map((month) => (
        <section key={month}>
          <h2 className="text-lg">{month}</h2>
          <ul className="mt-3 rounded-[2rem] bg-card p-2">
            {requests
              .filter((request) => getMonth(request) === month)
              .map((request) => {
                const { weekday, day } = getTile(getPickupDate(request));
                const isUpcoming = beforeCollection.includes(request.status);
                return (
                  <li key={request._id}>
                    <Link
                      href={`/dashboard/requests/${request._id}`}
                      className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-3 rounded-3xl p-3 transition-colors duration-300 outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 md:grid-cols-[auto_1fr_5rem_6rem_9rem] md:gap-x-5"
                    >
                      <span
                        className={`grid size-16 place-content-center rounded-2xl text-center ${
                          isUpcoming ? 'bg-signal text-forest' : 'bg-secondary'
                        }`}
                      >
                        <span className="text-xs">{weekday}</span>
                        <span className="text-2xl leading-none tracking-[-0.04em]">{day}</span>
                      </span>
                      <span className="col-span-2 min-w-0 md:col-span-1">
                        <span className="line-clamp-2 font-medium md:line-clamp-1">
                          {request.items.map((item) => item.name).join(', ')}
                        </span>
                        <span className="mt-1 block text-sm text-muted-foreground">
                          {request.requestNumber}, {request.areaName}
                        </span>
                      </span>
                      <span className="hidden text-right text-[0.95rem] tabular-nums md:block">
                        {formatWeight(getWeight(request))}
                      </span>
                      <span className="col-span-2 max-md:flex max-md:items-baseline max-md:gap-2 md:col-span-1 md:text-right">
                        <span
                          className={`tabular-nums ${isStopped(request) ? 'text-muted-foreground line-through' : ''}`}
                        >
                          {formatPrice(request.finalFee ?? request.estimatedFee)}
                        </span>
                        <span className="block text-sm text-muted-foreground">
                          {getFeeNote(request)}
                        </span>
                      </span>
                      <span className="flex justify-end">
                        <StatusBadge status={request.status} />
                      </span>
                    </Link>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </div>
  );
}
