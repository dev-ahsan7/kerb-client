import { formatWeight } from '@/lib/format';
import type { RequestItem } from '@/lib/types';

// How much of every waste type could be recycled
export function RecyclingSummary({ items }: { items: RequestItem[] }) {
  return (
    <section className="rounded-[2rem] bg-card p-5 sm:p-8">
      <h2 className="text-2xl">Recycling summary</h2>
      <ul className="mt-6 space-y-8">
        {items.map((item) => {
          const recycled = item.recyclableWeight ?? 0;
          const rest = item.nonRecyclableWeight ?? 0;
          const percent = Math.round((recycled / (recycled + rest || 1)) * 100);
          return (
            <li key={item._id}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg">{item.name}</h3>
                <p>{percent}% recycled</p>
              </div>
              <div className="mt-3 flex h-3 gap-0.5 overflow-hidden rounded-full" aria-hidden>
                <div className="bg-primary" style={{ width: `${percent}%` }} />
                <div className="flex-1 bg-[#c3cfbd]" />
              </div>
              <dl className="mt-3 flex justify-between gap-4 text-sm">
                <div>
                  <dt className="text-muted-foreground">Recycled</dt>
                  <dd className="tabular-nums">{formatWeight(recycled)}</dd>
                </div>
                <div className="text-right">
                  <dt className="text-muted-foreground">Not recyclable</dt>
                  <dd className="tabular-nums">{formatWeight(rest)}</dd>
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
          );
        })}
      </ul>
    </section>
  );
}
