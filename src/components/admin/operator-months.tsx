'use client';
import { MonthChart } from '@/components/admin/month-chart';
import { formatWeight } from '@/lib/format';
import type { OperatorDetails } from '@/lib/types';

export function OperatorMonths({ monthly }: { monthly: OperatorDetails['monthly'] }) {
  return (
    <section className="flex min-w-0 flex-col rounded-[2rem] bg-card p-5 sm:p-8">
      <h2 className="text-2xl">Collected per month</h2>
      <MonthChart data={monthly} title="Collected per month" format={formatWeight} />
    </section>
  );
}
