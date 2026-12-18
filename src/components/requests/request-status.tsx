import Link from 'next/link';
import { ConfirmButton } from '@/components/dashboard/confirm-button';
import { PayButton } from '@/components/payments/pay-button';
import { OperatorInfo } from '@/components/requests/operator-info';
import { Button } from '@/components/ui/button';
import { formatDay, formatPrice, formatSlot, formatWeight } from '@/lib/format';
import { beforeCollection, getPickupDate } from '@/lib/requests';
import type { CollectionRequest } from '@/lib/types';

// What is happening now, in plain words
const getMessage = (request: CollectionRequest) => {
  const operator = request.operator?.name ?? 'Your operator';
  const day = formatDay(getPickupDate(request));
  const slot = formatSlot(request.scheduledSlot ?? request.timeSlot);
  const recycled = request.items.reduce((sum, item) => sum + (item.recyclableWeight ?? 0), 0);

  switch (request.status) {
    case 'REQUESTED':
      return {
        title: 'We are checking your request',
        text: `You asked for ${day}, ${slot}. We choose your operator next.`,
      };
    case 'APPROVED':
      return {
        title: 'Your request is approved',
        text: `${operator} confirms the time next. You asked for ${day}, ${slot}.`,
      };
    case 'SCHEDULED':
      return {
        title: `We come on ${day}`,
        text: `${operator} arrives between ${slot.replace('\u00a0to\u00a0', ' and ')}. Have your bags ready at the door.`,
      };
    case 'COLLECTED':
      return {
        title: 'Your waste is on our truck',
        text: `${operator} is confirming the weight and your final fee.`,
      };
    case 'AWAITING_PAYMENT':
      return {
        title: `Your final fee is ${formatPrice(request.finalFee ?? 0)}`,
        text:
          request.paymentStatus === 'FAILED'
            ? 'Your last payment did not go through. You can try again with any card.'
            : 'We weighed everything, so this is the amount to pay.',
      };
    case 'PAID':
      return {
        title: 'Paid, thank you',
        text: 'We are sorting your waste now. Your recycling summary comes next.',
      };
    case 'COMPLETED':
      return {
        title: `${formatWeight(recycled)} went to recycling`,
        text: 'Everything is collected, paid and sorted.',
      };
    case 'REJECTED':
      return {
        title: 'We could not take this request',
        text: request.rejectionReason ?? 'Please contact us if you want to know more.',
      };
    default:
      return {
        title: 'This pickup is cancelled',
        text:
          request.cancelledBy === 'admin'
            ? 'Our office cancelled it. Nobody will come and there is nothing to pay.'
            : 'Nobody will come and there is nothing to pay.',
      };
  }
};

export function RequestStatus({ request }: { request: CollectionRequest }) {
  const { title, text } = getMessage(request);
  const canCancel = beforeCollection.includes(request.status);
  const isOver = ['COMPLETED', 'REJECTED', 'CANCELLED'].includes(request.status);

  return (
    <section
      className={`flex flex-col rounded-[2rem] p-5 sm:p-8 ${
        request.status === 'AWAITING_PAYMENT' ? 'bg-signal text-forest' : 'bg-card'
      }`}
    >
      <h2 className="max-w-xl text-4xl leading-[1.05] sm:text-5xl">{title}</h2>
      <p className="mt-4 max-w-lg text-lg leading-8 opacity-75">{text}</p>

      {(request.operator || canCancel || isOver) && (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/10 pt-5">
          {request.operator ? (
            <OperatorInfo operator={request.operator} />
          ) : (
            <p className="text-[0.95rem] text-muted-foreground">
              {canCancel ? 'No operator yet' : 'No operator was assigned'}
            </p>
          )}
          {canCancel && (
            <ConfirmButton
              label="Cancel pickup"
              title="Cancel this pickup?"
              text={`${request.requestNumber} will be closed and nobody will come. It costs nothing, but you cannot undo it.`}
              method="PATCH"
              path={`/requests/${request._id}/cancel`}
              successMessage="Your pickup is cancelled."
            />
          )}
          {request.status === 'AWAITING_PAYMENT' && (
            <PayButton requestId={request._id} paymentStatus={request.paymentStatus} />
          )}
          {isOver && (
            <Button
              variant="outline"
              render={
                <Link href={`/dashboard/request-pickup?category=${request.items[0].categoryId}`} />
              }
              nativeButton={false}
            >
              Request a new pickup
            </Button>
          )}
        </div>
      )}
    </section>
  );
}
