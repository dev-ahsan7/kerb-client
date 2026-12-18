import type { Metadata } from 'next';
import {
  CalendarCheck,
  CheckCheck,
  Clock,
  ListChecks,
  Recycle,
  Scale,
  Truck,
  Users,
} from 'lucide-react';
import { AreaTable } from '@/components/admin/area-table';
import { CategoryWeights } from '@/components/admin/category-weights';
import { CenterPerformance } from '@/components/admin/center-performance';
import { MonthlyActivity } from '@/components/admin/monthly-activity';
import { RecycledWaste } from '@/components/admin/recycled-waste';
import { RevenuePanel } from '@/components/admin/revenue-panel';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatCard } from '@/components/dashboard/stat-card';
import { StatusOverview } from '@/components/dashboard/status-overview';
import { FadeIn } from '@/components/shared/fade-in';
import { getAdminStats, getMe } from '@/lib/api';
import { formatWeight } from '@/lib/format';

export const metadata: Metadata = { title: 'Admin dashboard' };

export default async function AdminDashboardPage() {
  const [user, stats] = await Promise.all([getMe(), getAdminStats()]);

  // A new platform has no history yet, so the charts start at the first month with a request.
  // They always show at least six months.
  const firstMonth = stats.monthly.findIndex((item) => item.requests > 0);
  const monthly = stats.monthly.slice(firstMonth === -1 ? 6 : Math.min(firstMonth, 6));

  return (
    <>
      <PageHeader
        title={`Hello, ${user.name.split(' ')[0]}`}
        text="Here is how the whole platform is doing."
      />

      <div className="space-y-4">
        <FadeIn className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_20rem]">
          <RevenuePanel total={stats.revenue} monthly={monthly} />
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-1">
            <StatCard
              label="Pending requests"
              value={stats.pending}
              icon={Clock}
              className="bg-signal text-forest"
              href="/admin/requests?status=REQUESTED"
            />
            <StatCard label="Scheduled pickups" value={stats.scheduled} icon={CalendarCheck} />
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatCard label="Total requests" value={stats.requests} icon={ListChecks} />
          <StatCard label="Completed requests" value={stats.completed} icon={CheckCheck} />
          <StatCard label="Total customers" value={stats.customers} icon={Users} />
          <StatCard
            label="Total operators"
            value={stats.operators}
            icon={Truck}
            href="/admin/operators"
          />
        </FadeIn>

        <FadeIn className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_20rem]">
          <MonthlyActivity monthly={monthly} />
          <StatusOverview
            byStatus={stats.byStatus}
            total={stats.requests}
            emptyText="No requests yet."
          />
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

        <FadeIn className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <RecycledWaste
            collected={stats.wasteCollected}
            recycled={stats.wasteRecycled}
            notRecycled={stats.wasteNotRecycled}
          />
          <AreaTable areas={stats.byArea} />
        </FadeIn>

        <FadeIn>
          <CenterPerformance centers={stats.byCenter} />
        </FadeIn>
      </div>
    </>
  );
}
