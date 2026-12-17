import { Truck } from '@/components/home/street-art';
import { formatDateTime, formatStatus } from '@/lib/format';
import { isStopped } from '@/lib/requests';
import type { CollectionRequest } from '@/lib/types';

const stops = [
  { status: 'REQUESTED', label: 'Request sent' },
  { status: 'APPROVED', label: 'Approved' },
  { status: 'SCHEDULED', label: 'Pickup scheduled' },
  { status: 'COLLECTED', label: 'Waste collected' },
  { status: 'AWAITING_PAYMENT', label: 'Final fee ready' },
  { status: 'PAID', label: 'Payment received' },
  { status: 'COMPLETED', label: 'Sorted and recycled' },
];

// A road with a stop for every step, the truck waits at the newest one
export function RequestTimeline({ request }: { request: CollectionRequest }) {
  // The newest time, because a request can be approved twice
  const getTime = (status: string) =>
    request.history.findLast((item) => item.status === status)?.at;

  // A stopped request only shows the stops it reached
  const road = isStopped(request)
    ? [
        ...stops.filter((stop) => getTime(stop.status)),
        { status: request.status, label: formatStatus(request.status) },
      ]
    : stops;
  const current = road.findIndex((stop) => stop.status === request.status);

  return (
    <section className="rounded-[2rem] bg-forest p-5 text-white sm:p-8">
      <h2 className="text-lg">Timeline</h2>
      <ol className="mt-6">
        {road.map((stop, index) => {
          const time = index <= current && getTime(stop.status);
          return (
            <li
              key={stop.status}
              aria-current={index === current ? 'step' : undefined}
              className="relative flex min-h-17 gap-4 last:min-h-12"
            >
              {index < road.length - 1 && (
                <span
                  className={`absolute top-3 left-[0.3125rem] h-full border-l-2 ${
                    index < current ? 'border-signal' : 'border-dashed border-white/30'
                  }`}
                  aria-hidden
                />
              )}
              <span
                className={`relative mt-1.5 size-3 shrink-0 rounded-full ${
                  index <= current ? 'bg-signal' : 'bg-[#4b6357]'
                }`}
                aria-hidden
              />
              <div className="flex-1 pb-3">
                <p className={index <= current ? '' : 'text-white/65'}>{stop.label}</p>
                {time && (
                  <p className="mt-0.5 text-sm text-white/65">
                    <time dateTime={time}>{formatDateTime(time)}</time>
                  </p>
                )}
              </div>
              {index === current && !isStopped(request) && (
                <svg
                  viewBox="-2 174 132 73"
                  className="h-9 shrink-0 animate-in duration-1000 ease-out fade-in slide-in-from-left-12 motion-reduce:animate-none"
                  aria-hidden
                >
                  <Truck />
                </svg>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
