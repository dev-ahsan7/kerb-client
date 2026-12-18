import type { Metadata } from 'next';
import { CustomerInfo } from '@/components/admin/customer-info';
import { RequestDecision } from '@/components/admin/request-decision';
import { BackLink } from '@/components/dashboard/back-link';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { PickupInfo } from '@/components/requests/pickup-info';
import { RecyclingSummary } from '@/components/requests/recycling-summary';
import { RequestItems } from '@/components/requests/request-items';
import { RequestTimeline } from '@/components/requests/request-timeline';
import { getAdminRequest, getOperatorChoices } from '@/lib/api';
import { beforeCollection } from '@/lib/requests';

export const metadata: Metadata = { title: 'Request details' };

export default async function AdminRequestPage({ params }: PageProps<'/admin/requests/[id]'>) {
  const { id } = await params;
  const request = await getAdminRequest(id);
  const canAssign = beforeCollection.includes(request.status);
  const operators = canAssign ? await getOperatorChoices(id) : [];

  return (
    <>
      <BackLink href="/admin/requests">Requests</BackLink>
      <div className="mt-4 mb-6 flex flex-wrap items-center gap-x-4 gap-y-3">
        <h1 className="text-2xl sm:text-3xl">{request.requestNumber}</h1>
        <StatusBadge status={request.status} />
      </div>

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[1fr_22rem]">
        <RequestDecision request={request} operators={operators} />
        <div className="space-y-4 xl:sticky xl:top-22 xl:col-start-2 xl:row-span-4 xl:row-start-1">
          <CustomerInfo customer={request.customer} />
          <RequestTimeline request={request} />
        </div>
        <RequestItems request={request} />
        {request.status === 'COMPLETED' && <RecyclingSummary items={request.items} />}
        <PickupInfo request={request} />
      </div>
    </>
  );
}
