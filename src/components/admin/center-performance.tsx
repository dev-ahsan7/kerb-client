import Link from 'next/link';
import { formatWeight } from '@/lib/format';
import type { CenterStats } from '@/lib/types';

// A longer bar means more waste, the dark part was recycled
export function CenterPerformance({ centers }: { centers: CenterStats[] }) {
  const most = Math.max(...centers.map((center) => center.received));

  return (
    <section className="rounded-[2rem] bg-card p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <h2 className="text-2xl">Recycling centers</h2>
        {centers.length > 0 && (
          <div className="flex gap-5 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-primary" aria-hidden />
              Recycled
            </p>
            <p className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-[#a9bf9b]" aria-hidden />
              Not recycled
            </p>
          </div>
        )}
      </div>

      {centers.length === 0 ? (
        <p className="mt-4 text-muted-foreground">No waste has gone to a center yet.</p>
      ) : (
        <ul className="mt-6 space-y-6 sm:mt-7">
          {centers.map((center) => (
            <li key={center._id}>
              <div className="flex flex-wrap justify-between gap-x-6 gap-y-0.5 text-[0.95rem]">
                <Link
                  href={`/admin/recycling-centers/${center._id}`}
                  className="min-w-0 rounded-sm break-words underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {center.name}
                </Link>
                <p className="text-muted-foreground tabular-nums">
                  {formatWeight(center.received)} received,{' '}
                  <span className="text-foreground">
                    {Math.round((center.recycled / center.received) * 100)}% recycled
                  </span>
                </p>
              </div>
              <div
                className="mt-3 flex h-5 min-w-4 gap-0.5"
                style={{ width: `${(center.received / most) * 100}%` }}
                aria-hidden
              >
                {center.recycled > 0 && (
                  <div
                    className="min-w-1 rounded-md bg-primary"
                    style={{ width: `${(center.recycled / center.received) * 100}%` }}
                  />
                )}
                {center.notRecycled > 0 && (
                  <div className="min-w-1 flex-1 rounded-md bg-[#a9bf9b]" />
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
