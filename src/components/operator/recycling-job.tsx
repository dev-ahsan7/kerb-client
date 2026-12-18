import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { SortForm } from '@/components/operator/sort-form';
import { StepButton } from '@/components/operator/step-button';
import { RecycledBar } from '@/components/requests/recycled-bar';
import { formatDay, formatWeight } from '@/lib/format';
import { getPickupDate, getRecycled, getRecycledPercent, getWeight } from '@/lib/requests';
import type { CenterChoice, CollectionRequest } from '@/lib/types';

type RecyclingJobProps = {
  request: CollectionRequest;
  centers: CenterChoice[];
  // The first one on the page is already open
  isFirst: boolean;
};

// One paid pickup with a form for every waste type, or the result when it is completed
export function RecyclingJob({ request, centers, isFirst }: RecyclingJobProps) {
  // There is nothing to sort when the customer did not have a type after all
  const items = request.items.filter((item) => item.actualWeight !== 0);
  const isDone = request.status === 'COMPLETED';
  const sorted = items.filter((item) => item.processingStatus === 'PROCESSED');
  const nextItem = items.find((item) => item.processingStatus !== 'PROCESSED');

  return (
    <article className="rounded-[2rem] bg-card p-5 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <h2 className="text-2xl break-words">{request.customer.name}</h2>
          <p className="mt-1.5 text-muted-foreground">
            <Link
              href={`/operator/requests/${request._id}`}
              className="rounded-sm whitespace-nowrap text-foreground underline underline-offset-4 outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {request.requestNumber}
            </Link>
            , {formatWeight(getWeight(request))} collected on{' '}
            {formatDay(request.collectionDate ?? getPickupDate(request))}
          </p>
        </div>
        {isDone ? (
          <StatusBadge status={request.status} />
        ) : (
          <p className="tabular-nums">
            {sorted.length} of {items.length} sorted
          </p>
        )}
      </div>

      {isDone ? (
        <ul className="mt-5 divide-y border-t">
          {items.map((item) => (
            <li
              key={item._id}
              className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 pt-4 pb-4 last:pb-0 md:grid-cols-[1fr_14rem_11rem]"
            >
              <div className="min-w-0">
                <h3 className="text-base tracking-normal">{item.name}</h3>
                {item.recyclingCenterName && (
                  <p className="text-sm break-words text-muted-foreground">
                    {item.recyclingCenterName}
                  </p>
                )}
              </div>
              <RecycledBar item={item} className="max-md:order-3 max-md:col-span-2" />
              <p className="text-right text-[0.95rem] tabular-nums">
                {formatWeight(item.recyclableWeight ?? 0)} recycled
                <span className="block text-sm text-muted-foreground">
                  of {formatWeight(item.actualWeight ?? 0)}
                </span>
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 space-y-2">
          {items.map((item) => (
            <details
              key={item._id}
              open={isFirst && item === nextItem}
              className="fold group rounded-3xl bg-muted/70 transition-colors duration-300 hover:bg-muted open:bg-muted/70"
            >
              <summary className="flex list-none items-center gap-x-4 rounded-3xl p-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:px-6 [&::-webkit-details-marker]:hidden">
                <span className="grid min-w-0 flex-1 gap-x-4 sm:grid-cols-[1fr_auto] sm:items-center">
                  <span className="text-lg font-medium tracking-[-0.02em]">{item.name}</span>
                  <span className="text-[0.95rem] text-muted-foreground">
                    {item.processingStatus === 'PROCESSED'
                      ? `${getRecycledPercent(item)}% of ${formatWeight(item.actualWeight ?? 0)} recyclable`
                      : `${formatWeight(item.actualWeight ?? 0)}, not sorted yet`}
                  </span>
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-card transition-[rotate,background-color] duration-500 group-open:rotate-180 group-open:bg-signal">
                  <ChevronDown className="size-4.5" aria-hidden />
                </span>
              </summary>
              <SortForm requestId={request._id} item={item} centers={centers} />
            </details>
          ))}
        </div>
      )}

      {!isDone && !nextItem && (
        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div>
            <p className="text-2xl tracking-[-0.03em]">
              {formatWeight(getRecycled(request))} can be recycled
            </p>
            <p className="mt-2 max-w-md text-muted-foreground">
              The customer sees this as soon as you complete the request. After that you cannot
              change it.
            </p>
          </div>
          <StepButton
            label="Complete request"
            path={`/operator/requests/${request._id}/complete`}
            successMessage="The request is completed."
          />
        </div>
      )}
    </article>
  );
}
