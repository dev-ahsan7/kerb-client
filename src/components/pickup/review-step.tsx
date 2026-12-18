import Image from 'next/image';
import { formatDay, formatPrice, formatWeight } from '@/lib/format';
import { getFee, minFee } from '@/lib/pickup';
import type { Area, Category, PickupDetails, PickupItem } from '@/lib/types';

type ReviewStepProps = {
  categories: Category[];
  area: Area;
  items: PickupItem[];
  details: PickupDetails;
  total: number;
  onEdit: (step: number) => void;
};

export function ReviewStep({ categories, area, items, details, total, onEdit }: ReviewStepProps) {
  const rows = [
    { label: 'Day and time', value: `${formatDay(details.preferredDate)}, ${details.timeSlot}` },
    { label: 'Address', value: `${details.address}, ${area.name}, ${area.city}` },
    { label: 'Phone number', value: details.phone },
    { label: 'Instructions', value: details.instructions },
  ].filter((row) => row.value.trim());

  const editButton = (step: number, label: string) => (
    <button
      type="button"
      onClick={() => onEdit(step)}
      aria-label={label}
      className="rounded-sm text-[0.95rem] font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      Edit
    </button>
  );

  return (
    <div className="space-y-3">
      <section className="rounded-3xl border p-4 sm:p-5">
        <div className="flex items-baseline justify-between">
          <h3 className="text-lg">Your waste</h3>
          {editButton(1, 'Edit your waste')}
        </div>
        <ul className="mt-2 divide-y">
          {items.map((item) => {
            const category = categories.find((option) => option._id === item.categoryId)!;
            return (
              <li key={item.categoryId} className="flex items-center gap-4 py-4">
                {item.image && (
                  <Image
                    src={item.image}
                    alt=""
                    width={56}
                    height={56}
                    className="size-14 rounded-xl object-cover"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{category.name}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {formatWeight(Number(item.weight))} at {formatPrice(category.pricePerKg)} per kg
                  </p>
                  {item.description && (
                    <p className="mt-1 text-sm break-words">{item.description}</p>
                  )}
                </div>
                <p className="tabular-nums">{formatPrice(getFee(item, category))}</p>
              </li>
            );
          })}
        </ul>
        <p className="flex items-baseline justify-between border-t pt-4 font-medium">
          {total === minFee ? 'Minimum fee' : 'Estimated fee'}
          <span className="text-2xl tracking-[-0.03em] tabular-nums">{formatPrice(total)}</span>
        </p>
      </section>

      <section className="rounded-3xl border p-4 sm:p-5">
        <div className="flex items-baseline justify-between">
          <h3 className="text-lg">Your pickup</h3>
          {editButton(2, 'Edit your pickup')}
        </div>
        <dl className="mt-4 grid gap-5 sm:grid-cols-2">
          {rows.map((row) => (
            <div key={row.label}>
              <dt className="text-sm text-muted-foreground">{row.label}</dt>
              <dd className="mt-1 break-words">{row.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
