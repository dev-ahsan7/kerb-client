import { formatWeight } from '@/lib/format';

type RecycledWasteProps = { collected: number; recycled: number; notRecycled: number };

// One bar split in two, the numbers are written below it
export function RecycledWaste({ collected, recycled, notRecycled }: RecycledWasteProps) {
  const processed = recycled + notRecycled;
  const waiting = Math.max(0, collected - processed);
  const percent = (recycled / processed) * 100;

  return (
    <section className="flex flex-col rounded-[2rem] bg-card p-5 sm:p-8">
      <h2 className="text-2xl">Recycled waste</h2>

      {processed === 0 ? (
        <p className="mt-4 text-muted-foreground">No waste has been sorted yet.</p>
      ) : (
        <>
          <p className="mt-8 text-7xl leading-none tracking-[-0.05em] sm:text-8xl">
            {Math.round(percent)}%
          </p>
          <p className="mt-3 text-muted-foreground">of the sorted waste was recycled</p>

          <div className="mt-8 flex min-h-20 flex-1 gap-1" aria-hidden>
            {recycled > 0 && (
              <div className="min-w-2 rounded-2xl bg-primary" style={{ width: `${percent}%` }} />
            )}
            {notRecycled > 0 && <div className="min-w-2 flex-1 rounded-2xl bg-[#a9bf9b]" />}
          </div>

          <dl className="mt-5 flex flex-wrap justify-between gap-x-8 gap-y-4">
            <div>
              <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="size-2.5 rounded-full bg-primary" aria-hidden />
                Recycled
              </dt>
              <dd className="mt-1 text-xl tabular-nums">{formatWeight(recycled)}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="size-2.5 rounded-full bg-[#a9bf9b]" aria-hidden />
                Not recycled
              </dt>
              <dd className="mt-1 text-xl tabular-nums">{formatWeight(notRecycled)}</dd>
            </div>
            {waiting > 0 && (
              <div>
                <dt className="text-sm text-muted-foreground">Still to sort</dt>
                <dd className="mt-1 text-xl tabular-nums">{formatWeight(waiting)}</dd>
              </div>
            )}
          </dl>
        </>
      )}
    </section>
  );
}
