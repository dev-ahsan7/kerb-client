'use client';
import { useState } from 'react';
import { MonthChart } from '@/components/admin/month-chart';
import { formatWeight } from '@/lib/format';
import type { MonthStats } from '@/lib/types';

const formatRequests = (count: number) => (count === 1 ? '1 request' : `${count} requests`);

const views = {
  requests: { label: 'Requests', title: 'Requests per month', format: formatRequests },
  weight: { label: 'Waste', title: 'Waste collected per month', format: formatWeight },
};

export function MonthlyActivity({ monthly }: { monthly: MonthStats[] }) {
  const [view, setView] = useState<keyof typeof views>('requests');
  const { title, format } = views[view];

  return (
    <section className="flex min-w-0 flex-col rounded-[2rem] bg-card p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl" aria-live="polite">
          {title}
        </h2>
        <div role="group" aria-label="Show in the chart" className="flex rounded-full bg-muted p-1">
          {(['requests', 'weight'] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={view === key}
              onClick={() => setView(key)}
              className={`h-9 cursor-pointer rounded-full px-4 text-sm font-medium transition-colors duration-300 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 ${
                view === key
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {views[key].label}
            </button>
          ))}
        </div>
      </div>
      <MonthChart
        data={monthly.map((item) => ({ month: item.month, value: item[view] }))}
        title={title}
        format={format}
      />
    </section>
  );
}
