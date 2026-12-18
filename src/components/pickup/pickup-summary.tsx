import { getBagColor, KerbBags } from '@/components/pickup/kerb-bags';
import { formatPrice, formatShortDate, formatWeight } from '@/lib/format';
import { isWeight, minFee } from '@/lib/pickup';
import type { Area, Category, PickupDetails, PickupItem } from '@/lib/types';

type PickupSummaryProps = {
  categories: Category[];
  area?: Area;
  items: PickupItem[];
  details: PickupDetails;
  total: number;
  isReady: boolean;
};

export function PickupSummary(props: PickupSummaryProps) {
  const { categories, area, items, details, total, isReady } = props;

  return (
    <aside className="rounded-[2rem] bg-forest p-5 text-white sm:p-7 xl:sticky xl:top-22">
      <h2 className="text-lg">Your pickup</h2>
      <div className="mt-4">
        <KerbBags categories={categories} items={items} truckIsHere={isReady} />
      </div>

      {items.length === 0 ? (
        <p className="mt-5 text-[0.95rem] text-white/75">Choose your waste to fill the kerb.</p>
      ) : (
        <ul className="mt-5 space-y-2.5 text-[0.95rem]">
          {items.map((item) => (
            <li key={item.categoryId} className="flex items-center gap-3">
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ background: getBagColor(categories, item.categoryId) }}
              />
              <span className="flex-1">
                {categories.find((category) => category._id === item.categoryId)?.name}
              </span>
              {isWeight(item.weight) && (
                <span className="text-white/75 tabular-nums">
                  {formatWeight(Number(item.weight))}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}

      {(area || details.preferredDate) && (
        <p className="mt-5 border-t border-white/15 pt-5 text-[0.95rem] text-white/75">
          {[
            area?.name,
            details.preferredDate && formatShortDate(details.preferredDate),
            details.timeSlot,
          ]
            .filter(Boolean)
            .join(', ')}
        </p>
      )}

      <div className="mt-5 border-t border-white/15 pt-5">
        <p className="text-[0.95rem]">Estimated fee</p>
        <p className="mt-1 text-5xl tracking-[-0.05em] tabular-nums" aria-live="polite">
          {formatPrice(total)}
        </p>
        <p className="mt-4 text-sm leading-6 text-white/75">
          You pay after the collection. The final fee uses the real weight and the prices you see
          now. Every pickup costs at least {formatPrice(minFee)}.
        </p>
      </div>
    </aside>
  );
}
