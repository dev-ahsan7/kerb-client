import Link from 'next/link';
import { KerbBags } from '@/components/pickup/kerb-bags';
import { Button } from '@/components/ui/button';
import { formatDay, formatPrice, formatSlot } from '@/lib/format';
import type { Category, CollectionRequest, PickupItem } from '@/lib/types';

type RequestSentProps = {
  request: CollectionRequest;
  categories: Category[];
  items: PickupItem[];
  onRestart: () => void;
};

export function RequestSent({ request, categories, items, onRestart }: RequestSentProps) {
  const rows = [
    { label: 'Request number', value: request.requestNumber },
    {
      label: 'Pickup',
      value: `${formatDay(request.preferredDate)}, ${formatSlot(request.timeSlot)}`,
    },
    { label: 'Estimated fee', value: formatPrice(request.estimatedFee) },
  ];

  return (
    <div className="rounded-[2rem] bg-forest p-5 text-white sm:p-10">
      <div className="max-w-sm">
        <KerbBags categories={categories} items={items} truckIsHere />
      </div>
      <h1 tabIndex={-1} className="mt-8 text-4xl leading-[1.05] outline-none sm:text-6xl">
        We have your request
      </h1>
      <p className="mt-5 max-w-lg text-lg leading-8 text-white/75">
        We check it first and then choose your operator. You can follow every step in your
        dashboard.
      </p>
      <dl className="mt-8 grid gap-5 border-y border-white/15 py-6 md:grid-cols-[auto_1fr_auto] md:gap-12">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-sm text-white/75">{row.label}</dt>
            <dd className="mt-1 text-lg">{row.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 flex flex-wrap gap-2">
        <Button
          size="lg"
          variant="signal"
          render={<Link href={`/dashboard/requests/${request._id}`} />}
          nativeButton={false}
        >
          View request
        </Button>
        <Button size="lg" className="bg-white/15 hover:bg-white/25" onClick={onRestart}>
          Request another pickup
        </Button>
      </div>
    </div>
  );
}
