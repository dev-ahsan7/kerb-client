import { RecycledBar } from '@/components/requests/recycled-bar';
import { formatWeight } from '@/lib/format';
import { getRecycledPercent } from '@/lib/requests';
import type { RequestItem } from '@/lib/types';

// How much of every waste type could be recycled
export function RecyclingSummary({ items }: { items: RequestItem[] }) {
  // A type with 0 kg was not there after all
  const collected = items.filter((item) => item.actualWeight !== 0);

  return (
    <section className="rounded-[2rem] bg-card p-5 sm:p-8">
      <h2 className="text-2xl">Recycling summary</h2>
      <ul className="mt-6 space-y-8">
        {collected.map((item) => (
          <li key={item._id}>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-lg">{item.name}</h3>
              <p>{getRecycledPercent(item)}% recycled</p>
            </div>
            <RecycledBar item={item} className="mt-3" />
            <dl className="mt-3 flex justify-between gap-4 text-sm">
              <div>
                <dt className="text-muted-foreground">Recycled</dt>
                <dd className="tabular-nums">{formatWeight(item.recyclableWeight ?? 0)}</dd>
              </div>
              <div className="text-right">
                <dt className="text-muted-foreground">Not recyclable</dt>
                <dd className="tabular-nums">{formatWeight(item.nonRecyclableWeight ?? 0)}</dd>
              </div>
            </dl>
            {item.recyclingCenterName && (
              <p className="mt-3 text-[0.95rem] text-muted-foreground">
                Sorted at {item.recyclingCenterName}
              </p>
            )}
            {item.processingNotes && (
              <p className="mt-1 text-[0.95rem] break-words">{item.processingNotes}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
