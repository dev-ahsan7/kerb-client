import Link from 'next/link';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { formatPrice, formatShortDate } from '@/lib/format';
import type { CollectionRequest } from '@/lib/types';

export function RecentRequests({ requests }: { requests: CollectionRequest[] }) {
  return (
    <section className="rounded-[2rem] bg-card p-5 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl">Recent requests</h2>
        {requests.length > 0 && (
          <Link
            href="/dashboard/requests"
            className="rounded-sm text-[0.95rem] font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            See all
          </Link>
        )}
      </div>

      {requests.length === 0 && (
        <p className="mt-4 text-muted-foreground">
          Your requests will show here as soon as you send the first one.
        </p>
      )}

      <ul className="mt-4 divide-y empty:hidden">
        {requests.map((request) => (
          <li key={request._id} className="py-1">
            <Link
              href={`/dashboard/requests/${request._id}`}
              className="-mx-3 grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 rounded-2xl px-3 py-3.5 transition-colors duration-300 outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 sm:grid-cols-[1fr_6rem_8rem]"
            >
              <span className="min-w-0">
                <span className="block truncate font-medium">
                  {request.items.map((item) => item.name).join(', ')}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {request.requestNumber}, {formatShortDate(request.createdAt)}
                </span>
              </span>
              <span className="text-right tabular-nums">
                {formatPrice(request.finalFee ?? request.estimatedFee)}
              </span>
              <span className="flex sm:justify-end">
                <StatusBadge status={request.status} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
