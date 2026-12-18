import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CalendarCheck, CheckCheck, Clock, ListChecks, Scale, Wallet } from 'lucide-react';
import { NextPickup } from '@/components/dashboard/next-pickup';
import { PageHeader } from '@/components/dashboard/page-header';
import { RecentRequests } from '@/components/dashboard/recent-requests';
import { StatCard } from '@/components/dashboard/stat-card';
import { StatusOverview } from '@/components/dashboard/status-overview';
import { PaymentDue } from '@/components/payments/payment-due';
import { FadeIn } from '@/components/shared/fade-in';
import { Button } from '@/components/ui/button';
import { getCustomerStats, getMe } from '@/lib/api';
import { formatPrice, formatWeight } from '@/lib/format';

export const metadata: Metadata = { title: 'Dashboard' };

export default async function CustomerDashboardPage() {
  const [user, stats] = await Promise.all([getMe(), getCustomerStats()]);

  return (
    <>
      <PageHeader
        title={`Hello, ${user.name.split(' ')[0]}`}
        text="Here is where your pickups stand."
      >
        <Button
          size="lg"
          render={<Link href="/dashboard/request-pickup" />}
          nativeButton={false}
        >
          Request Pickup
          <ArrowRight
            className="transition-transform duration-300 group-hover/button:translate-x-1"
            aria-hidden
          />
        </Button>
      </PageHeader>

      <div className="space-y-4">
        {stats.due.map((request) => (
          <PaymentDue key={request._id} request={request} />
        ))}
        <FadeIn className="grid gap-4 xl:grid-cols-[1fr_20rem]">
          <NextPickup pickups={stats.upcoming} />
          <div className="grid gap-4 min-[26rem]:grid-cols-2 xl:grid-cols-1">
            <StatCard
              label="Total waste collected"
              value={formatWeight(stats.wasteCollected)}
              icon={Scale}
              className={stats.due.length > 0 ? undefined : 'bg-signal text-forest'}
            />
            <StatCard
              label="Total amount paid"
              value={formatPrice(stats.amountPaid)}
              icon={Wallet}
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatCard label="Total requests" value={stats.total} icon={ListChecks} />
          <StatCard label="Pending requests" value={stats.pending} icon={Clock} />
          <StatCard label="Scheduled pickups" value={stats.scheduled} icon={CalendarCheck} />
          <StatCard label="Completed collections" value={stats.completed} icon={CheckCheck} />
        </FadeIn>

        <FadeIn className="grid gap-4 xl:grid-cols-[1fr_20rem]">
          <RecentRequests requests={stats.recent} />
          <StatusOverview
            byStatus={stats.byStatus}
            total={stats.total}
            emptyText="You have no requests to follow yet."
          />
        </FadeIn>
      </div>
    </>
  );
}
