import type { Metadata } from 'next';
import { BackLink } from '@/components/dashboard/back-link';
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
      <BackLink href="/dashboard/requests">My requests</BackLink>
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
