'use client';
import { MonthChart } from '@/components/admin/month-chart';
import { formatMonth, formatPrice } from '@/lib/format';
import type { MonthStats } from '@/lib/types';

type RevenuePanelProps = { total: number; monthly: MonthStats[] };

export function RevenuePanel({ total, monthly }: RevenuePanelProps) {
  const thisMonth = monthly[monthly.length - 1];

  return (
    <section className="flex min-w-0 flex-col rounded-[2rem] bg-forest p-5 text-white sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <h2 className="text-[0.95rem] text-white/75">Total revenue</h2>
          <p className="mt-3 text-4xl tracking-[-0.045em] min-[24rem]:text-5xl sm:text-6xl">
            {formatPrice(total)}
          </p>
        </div>
        <div className="sm:text-right">
          <p className="text-[0.95rem] text-white/75">{formatMonth(thisMonth.month)}</p>
          <p className="mt-1 text-2xl tracking-[-0.03em]">{formatPrice(thisMonth.revenue)}</p>
        </div>
      </div>
      <MonthChart
        data={monthly.map((item) => ({ month: item.month, value: item.revenue }))}
        title="Revenue per month"
        format={formatPrice}
        dark
      />
    </section>
  );
}
