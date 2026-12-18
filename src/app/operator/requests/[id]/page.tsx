import type { Metadata } from 'next';
import { CustomerInfo } from '@/components/admin/customer-info';
import { BackLink } from '@/components/dashboard/back-link';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { PickupAction } from '@/components/operator/pickup-action';
import { PickupInfo } from '@/components/requests/pickup-info';
import { RecyclingSummary } from '@/components/requests/recycling-summary';
import { RequestItems } from '@/components/requests/request-items';
import { RequestTimeline } from '@/components/requests/request-timeline';
import { getOperatorRequest } from '@/lib/api';

export const metadata: Metadata = { title: 'Request details' };

export default async function OperatorRequestPage({
  params,
}: PageProps<'/operator/requests/[id]'>) {
  const { id } = await params;
  const request = await getOperatorRequest(id);

  return (
    <>
      <BackLink href="/operator/requests">Requests</BackLink>
      <div className="mt-4 mb-6 flex flex-wrap items-center gap-x-4 gap-y-3">
        <h1 className="text-2xl sm:text-3xl">{request.requestNumber}</h1>
        <StatusBadge status={request.status} />
      </div>

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[1fr_22rem]">
        <PickupAction request={request} />
        <div className="space-y-4 xl:sticky xl:top-22 xl:col-start-2 xl:row-span-4 xl:row-start-1">
          <CustomerInfo customer={request.customer} />
          <RequestTimeline request={request} />
        </div>
        <PickupInfo request={request} />
        <RequestItems request={request} />
        {request.status === 'COMPLETED' && <RecyclingSummary items={request.items} />}
      </div>
    </>
  );
}
