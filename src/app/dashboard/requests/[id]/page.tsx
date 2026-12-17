import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { PickupInfo } from '@/components/requests/pickup-info';
import { RecyclingSummary } from '@/components/requests/recycling-summary';
import { RequestItems } from '@/components/requests/request-items';
import { RequestStatus } from '@/components/requests/request-status';
import { RequestTimeline } from '@/components/requests/request-timeline';
import { getMyRequest } from '@/lib/api';

export const metadata: Metadata = { title: 'Request details' };

export default async function MyRequestPage({ params }: PageProps<'/dashboard/requests/[id]'>) {
  const request = await getMyRequest((await params).id);

  return (
    <>
      <Link
        href="/dashboard/requests"
        className="group inline-flex items-center gap-2 rounded-sm text-[0.95rem] text-muted-foreground transition-colors duration-300 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <ArrowLeft
          className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
          aria-hidden
        />
        My requests
      </Link>
      <div className="mt-4 mb-6 flex flex-wrap items-center gap-x-4 gap-y-3">
        <h1 className="text-2xl sm:text-3xl">{request.requestNumber}</h1>
        <StatusBadge status={request.status} />
      </div>

      <div className="grid items-start gap-4 xl:grid-cols-[1fr_22rem]">
        <RequestStatus request={request} />
        <div className="xl:sticky xl:top-22 xl:col-start-2 xl:row-span-4 xl:row-start-1">
          <RequestTimeline request={request} />
        </div>
        <RequestItems request={request} />
        {request.status === 'COMPLETED' && <RecyclingSummary items={request.items} />}
        <PickupInfo request={request} />
      </div>
    </>
  );
}
