import Image from 'next/image';
import { formatDay, formatSlot } from '@/lib/format';
import { isStopped } from '@/lib/requests';
import type { CollectionRequest } from '@/lib/types';

export function PickupInfo({ request }: { request: CollectionRequest }) {
  const rows = [
    { label: 'Address', value: `${request.address}, ${request.areaName}, ${request.city}` },
    { label: 'Phone number', value: request.customer.phone },
    {
      label: 'Preferred time',
      value: `${formatDay(request.preferredDate)}, ${formatSlot(request.timeSlot)}`,
    },
    {
      label: 'Scheduled for',
      value: request.scheduledDate
        ? `${formatDay(request.scheduledDate)}, ${formatSlot(request.scheduledSlot ?? '')}`
        : !isStopped(request) && 'Not scheduled yet',
    },
    {
      label: 'Collected on',
      value: request.collectionDate && formatDay(request.collectionDate),
    },
    { label: 'Instructions from the customer', value: request.instructions },
    { label: 'Notes from the operator', value: request.collectionNotes },
  ].filter((row) => row.value);

  return (
    <section className="rounded-[2rem] bg-card p-5 sm:p-8">
      <h2 className="text-2xl">Pickup</h2>
      <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-sm text-muted-foreground">{row.label}</dt>
            <dd className="mt-1 break-words">{row.value}</dd>
          </div>
        ))}
      </dl>
      {request.proofImage && (
        <figure className="mt-6">
          <Image
            src={request.proofImage}
            alt="The waste at the collection"
            width={640}
            height={400}
            className="aspect-[16/10] w-full max-w-lg rounded-3xl object-cover"
          />
          <figcaption className="mt-2 text-sm text-muted-foreground">
            Photo from the collection
          </figcaption>
        </figure>
      )}
    </section>
  );
}
