import type { Metadata } from 'next';
import { CalendarCheck, CheckCheck, ClipboardPlus, ListChecks, Recycle, Scale, Truck } from 'lucide-react';
import { CategoryWeights } from '@/components/admin/category-weights';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatCard } from '@/components/dashboard/stat-card';
import { MonthPanel } from '@/components/operator/month-panel';
import { NextPickups } from '@/components/operator/next-pickups';
import { FadeIn } from '@/components/shared/fade-in';
import { getMe, getOperatorStats } from '@/lib/api';
import { formatDay, formatWeight } from '@/lib/format';

export const metadata: Metadata = { title: 'Operator dashboard' };

export default async function OperatorDashboardPage() {
  const [user, stats] = await Promise.all([getMe(), getOperatorStats()]);

  return (
    <>
      <PageHeader
        title={`Hello, ${user.name.split(' ')[0]}`}
        text={`Today is ${formatDay(new Date().toISOString())}.`}
      />

      <div className="space-y-4">
        <FadeIn className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_20rem]">
          <NextPickups pickups={stats.upcoming} />
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-1">
            <StatCard
              label="New assigned requests"
              value={stats.new}
              icon={ClipboardPlus}
              className="bg-signal text-forest"
              href="/operator/requests?status=APPROVED"
            />
            <StatCard
              label="Scheduled pickups"
              value={stats.scheduled}
              icon={CalendarCheck}
              href="/operator/requests?status=SCHEDULED"
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="grid grid-cols-2 gap-4 md:grid-cols-3">
          <StatCard
            label="Total assigned requests"
            value={stats.assigned}
            icon={ListChecks}
            className="bg-card max-md:col-span-2"
            href="/operator/requests"
          />
          <StatCard label="Collected requests" value={stats.collected} icon={Truck} />
          <StatCard
            label="Completed requests"
            value={stats.completed}
            icon={CheckCheck}
            href="/operator/requests?status=COMPLETED"
          />
        </FadeIn>

        <FadeIn className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <MonthPanel monthly={stats.monthly} show="pickups" />
          <MonthPanel monthly={stats.monthly} show="weight" />
        </FadeIn>

        <FadeIn className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_20rem]">
          <CategoryWeights categories={stats.byCategory} total={stats.wasteCollected} />
          <div className="grid gap-4 min-[26rem]:grid-cols-2 xl:grid-cols-1">
            <StatCard
              label="Total waste collected"
              value={formatWeight(stats.wasteCollected)}
              icon={Scale}
            />
            <StatCard
              label="Total recycled waste"
              value={formatWeight(stats.wasteRecycled)}
              icon={Recycle}
            />
          </div>
        </FadeIn>
      </div>
    </>
  );
}
