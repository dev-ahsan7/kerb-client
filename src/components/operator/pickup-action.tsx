import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { CollectForm } from '@/components/operator/collect-form';
import { ContactButtons } from '@/components/operator/contact-buttons';
import { ScheduleForm } from '@/components/operator/schedule-form';
import { StepButton } from '@/components/operator/step-button';
import { Button } from '@/components/ui/button';
import { formatDay, formatPrice, formatSlot, formatWeight } from '@/lib/format';
import { getPickupDate, getRecycled, getWeight } from '@/lib/requests';
import type { CollectionRequest } from '@/lib/types';

// What the operator has to know or do now
const getMessage = (request: CollectionRequest) => {
  const customer = request.customer.name.split(' ')[0];
  const day = formatDay(getPickupDate(request));
  const slot = formatSlot(request.scheduledSlot ?? request.timeSlot);

  switch (request.status) {
    case 'APPROVED':
      return { title: 'When can you come?', text: `${customer} asked for ${day}, ${slot}.` };
    case 'SCHEDULED':
      return { title: `Pickup on ${day}`, text: `${customer} expects you ${slot}.` };
    case 'COLLECTED':
      return {
        title: `The final fee is ${formatPrice(request.finalFee ?? 0)}`,
        text: `You collected ${formatWeight(getWeight(request))}. ${customer} can pay as soon as you confirm. After that you cannot change the weights.`,
      };
    case 'AWAITING_PAYMENT':
      return {
        title: `${customer} pays ${formatPrice(request.finalFee ?? 0)} next`,
        text: 'You can sort the waste after the payment.',
      };
    case 'PAID':
      return {
        title: 'Paid, ready to sort',
        text: `${customer} paid ${formatPrice(request.finalFee ?? 0)} by card. Now write down how much can be recycled.`,
      };
    case 'COMPLETED':
      return {
        title: `${formatWeight(getRecycled(request))} went to recycling`,
        text: 'Everything is collected, paid and sorted.',
      };
    default:
      return { title: 'This pickup is cancelled', text: 'You do not have to go there.' };
  }
};

type FoldOutProps = { label: string; children: React.ReactNode };

// For a form the operator only needs sometimes
function FoldOut({ label, children }: FoldOutProps) {
  return (
    <details className="group mt-8 border-t pt-5">
      <summary className="flex w-fit cursor-pointer list-none items-center gap-2 rounded-sm font-medium text-primary outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown
          className="size-4 transition-transform duration-300 group-open:rotate-180"
          aria-hidden
        />
      </summary>
      <div className="mt-6">{children}</div>
    </details>
  );
}

export function PickupAction({ request }: { request: CollectionRequest }) {
  const { title, text } = getMessage(request);
  const isBefore = ['APPROVED', 'SCHEDULED'].includes(request.status);

  return (
    // The new key closes the fold-outs and empties the forms after every save
    <section key={request.updatedAt} className="rounded-[2rem] bg-card p-5 sm:p-8">
      <h2 className="max-w-xl text-4xl leading-[1.05] sm:text-5xl">{title}</h2>
      <p className="mt-4 max-w-lg text-lg leading-8 wrap-anywhere text-muted-foreground">{text}</p>

      {isBefore && (
        <>
          <p className="mt-5 max-w-lg wrap-anywhere">
            {request.address}, {request.areaName}, {request.city}
          </p>
          {request.instructions && (
            <p className="mt-2 max-w-lg wrap-anywhere">
              <span className="text-muted-foreground">Instructions:</span> {request.instructions}
            </p>
          )}
          <ContactButtons request={request} />
        </>
      )}

      {request.status === 'APPROVED' && (
        <div className="mt-8 border-t pt-8">
          <ScheduleForm request={request} />
        </div>
      )}

      {request.status === 'SCHEDULED' && (
        <>
          <div className="mt-8 border-t pt-8">
            <h3 className="text-2xl">What did you collect?</h3>
            <p className="mt-2 text-muted-foreground">
              Weigh each type on its own. Enter 0 for a type you did not get.
            </p>
            <CollectForm request={request} />
          </div>
          <FoldOut label="Change the pickup time">
            <ScheduleForm request={request} />
          </FoldOut>
        </>
      )}

      {request.status === 'COLLECTED' && (
        <>
          <StepButton
            label="Confirm the fee"
            path={`/operator/requests/${request._id}/confirm-fee`}
            successMessage="The customer can pay now."
            className="mt-8"
          />
          <FoldOut label="Correct the weights">
            <CollectForm request={request} />
          </FoldOut>
        </>
      )}

      {request.status === 'PAID' && (
        <Button
          size="lg"
          className="mt-8"
          render={<Link href={`/operator/recycling?search=${request.requestNumber}`} />}
          nativeButton={false}
        >
          Sort the waste
        </Button>
      )}
    </section>
  );
}
