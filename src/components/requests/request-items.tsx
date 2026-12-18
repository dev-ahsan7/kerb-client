import Image from 'next/image';
import { formatPrice, formatStatus, formatWeight } from '@/lib/format';
import { minFee } from '@/lib/pickup';
import { isStopped } from '@/lib/requests';
import type { CollectionRequest } from '@/lib/types';

export function RequestItems({ request }: { request: CollectionRequest }) {
  const sum = request.items.reduce(
    (total, item) => total + (item.actualWeight ?? item.estimatedWeight) * item.pricePerKg,
    0,
  );

  return (
    <section className="rounded-[2rem] bg-card p-5 sm:p-8">
      <h2 className="text-2xl">Waste and fees</h2>

      <ul className="mt-3 divide-y">
        {request.items.map((item) => (
          <li key={item._id} className="flex gap-4 py-5">
            {item.image && (
              <a
                href={item.image}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <Image
                  src={item.image}
                  alt={`Photo of ${item.name}`}
                  width={72}
                  height={72}
                  className="size-18 rounded-2xl object-cover"
                />
              </a>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg">{item.name}</h3>
                <p className="tabular-nums">
                  {formatPrice((item.actualWeight ?? item.estimatedWeight) * item.pricePerKg)}
                </p>
              </div>
              {item.description && (
                <p className="mt-1 break-words text-muted-foreground">{item.description}</p>
              )}
              <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-[0.95rem]">
                <div>
                  <dt className="text-sm text-muted-foreground">Price per kg</dt>
                  <dd className="tabular-nums">{formatPrice(item.pricePerKg)}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Estimate</dt>
                  <dd className="tabular-nums">{formatWeight(item.estimatedWeight)}</dd>
                </div>
                {item.actualWeight !== undefined && (
                  <div>
                    <dt className="text-sm text-muted-foreground">Real weight</dt>
                    <dd className="tabular-nums">{formatWeight(item.actualWeight)}</dd>
                  </div>
                )}
              </dl>
            </div>
          </li>
        ))}
      </ul>

      <dl className="space-y-3 border-t pt-5">
        {sum < minFee && !isStopped(request) && (
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Minimum fee for every pickup</dt>
            <dd className="tabular-nums">{formatPrice(minFee)}</dd>
          </div>
        )}
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Estimated fee</dt>
          <dd className="tabular-nums">{formatPrice(request.estimatedFee)}</dd>
        </div>
        {!isStopped(request) && (
          <>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Payment</dt>
              <dd>{formatStatus(request.paymentStatus)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 pt-1">
              <dt className="text-lg">Final fee</dt>
              {request.finalFee === undefined || request.status === 'COLLECTED' ? (
                <dd className="text-right text-muted-foreground">
                  {request.status === 'COLLECTED' ? 'Being confirmed' : 'After we weigh it'}
                </dd>
              ) : (
                <dd className="text-4xl tracking-[-0.04em]">{formatPrice(request.finalFee)}</dd>
              )}
            </div>
          </>
        )}
      </dl>
    </section>
  );
}
