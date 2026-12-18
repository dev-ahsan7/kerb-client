'use client';
import { MonthChart } from '@/components/admin/month-chart';
import { formatWeight } from '@/lib/format';
import type { OperatorStats } from '@/lib/types';

const charts = {
  pickups: {
    title: 'Pickups per month',
    format: (count: number) => (count === 1 ? '1 pickup' : `${count} pickups`),
  },
  weight: { title: 'Waste collected per month', format: formatWeight },
};

type MonthPanelProps = { monthly: OperatorStats['monthly']; show: keyof typeof charts };

export function MonthPanel({ monthly, show }: MonthPanelProps) {
  const { title, format } = charts[show];

  return (
    <section className="flex min-w-0 flex-col rounded-[2rem] bg-card p-5 sm:p-8">
      <h2 className="text-2xl">{title}</h2>
      <MonthChart
        data={monthly.map((item) => ({ month: item.month, value: item[show] }))}
        title={title}
        format={format}
      />
    </section>
  );
}
