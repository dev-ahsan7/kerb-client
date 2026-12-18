import Image from 'next/image';
import { formatWeight } from '@/lib/format';
import type { CategoryStats } from '@/lib/types';

type CategoryWeightsProps = { categories: CategoryStats[]; total: number };

export function CategoryWeights({ categories, total }: CategoryWeightsProps) {
  return (
    <section className="min-w-0 rounded-[2rem] bg-card p-5 sm:p-8">
      <h2 className="text-2xl">Waste by category</h2>
      {categories.length === 0 && (
        <p className="mt-4 text-muted-foreground">Nothing has been collected yet.</p>
      )}
      <ul className="mt-7 grid grid-cols-1 gap-x-10 gap-y-6 empty:hidden md:grid-cols-2">
        {categories.map((category) => (
          <li key={category._id} className="flex items-center gap-4">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-2xl bg-muted">
              {category.image && (
                <Image src={category.image} alt="" fill sizes="112px" className="object-cover" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex justify-between gap-3 text-[0.95rem]">
                <span className="truncate">{category.name}</span>
                <span className="shrink-0 tabular-nums">{formatWeight(category.weight)}</span>
              </div>
              <div className="mt-2.5 flex items-center gap-3">
                <div className="h-2 flex-1 rounded-full bg-muted">
                  <div
                    className="h-full min-w-2 rounded-full bg-primary"
                    style={{ width: `${(category.weight / total) * 100}%` }}
                  />
                </div>
                <span className="w-10 text-right text-sm text-muted-foreground tabular-nums">
                  {Math.round((category.weight / total) * 100)}%
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
