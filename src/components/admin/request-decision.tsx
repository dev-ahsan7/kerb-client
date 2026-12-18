import { ChangeOperator } from '@/components/admin/change-operator';
import { OperatorPicker } from '@/components/admin/operator-picker';
import { RejectRequest } from '@/components/admin/reject-request';
import { ConfirmButton } from '@/components/dashboard/confirm-button';
import { OperatorInfo } from '@/components/requests/operator-info';
import { formatDay, formatPrice, formatSlot, formatWeight } from '@/lib/format';
import { getPickupDate } from '@/lib/requests';
import type { AdminRequest, OperatorChoice } from '@/lib/types';

type RequestDecisionProps = { request: AdminRequest; operators: OperatorChoice[] };

// What the admin has to know or do now
const getMessage = (request: AdminRequest) => {
  const customer = request.customer.name.split(' ')[0];
  const operator = request.operator?.name ?? 'The operator';
  const day = formatDay(getPickupDate(request));
  const slot = formatSlot(request.scheduledSlot ?? request.timeSlot);
  const recycled = request.items.reduce((sum, item) => sum + (item.recyclableWeight ?? 0), 0);

  switch (request.status) {
    case 'REQUESTED':
      return { title: 'Who collects this?', text: `${customer} asked for ${day}, ${slot}.` };
    case 'APPROVED':
      return {
        title: 'Waiting for a pickup time',
        text: `${operator} confirms it next. ${customer} asked for ${day}, ${slot}.`,
      };
    case 'SCHEDULED':
      return { title: `Pickup on ${day}`, text: `${operator} comes ${slot}.` };
    case 'COLLECTED':
      return { title: 'The waste is collected', text: `${operator} confirms the final fee next.` };
    case 'AWAITING_PAYMENT':
      return {
        title: `${customer} has to pay ${formatPrice(request.finalFee ?? 0)}`,
        text:
          request.paymentStatus === 'FAILED'
            ? 'The last payment did not go through.'
            : 'The final fee is ready and can be paid by card.',
      };
    case 'PAID':
      return { title: 'Paid', text: `${operator} sorts the waste next.` };
    case 'COMPLETED':
      return {
        title: `${formatWeight(recycled)} went to recycling`,
        text: 'Everything is collected, paid and sorted.',
      };
    case 'REJECTED':
      return { title: 'This request was rejected', text: request.rejectionReason ?? '' };
    default:
      return {
        title: 'This request was cancelled',
        text: request.cancelledBy === 'admin' ? 'By the office.' : `By ${customer}.`,
      };
  }
};

export function RequestDecision({ request, operators }: RequestDecisionProps) {
  const { title, text } = getMessage(request);
  const isNew = request.status === 'REQUESTED';
  const canChange = ['APPROVED', 'SCHEDULED'].includes(request.status);

  return (
    <section className={`rounded-[2rem] p-5 sm:p-8 ${isNew ? 'bg-signal text-forest' : 'bg-card'}`}>
      <h2 className="max-w-xl text-4xl leading-[1.05] sm:text-5xl">{title}</h2>
      <p className="mt-4 max-w-lg text-lg leading-8 wrap-anywhere opacity-75">{text}</p>

      {isNew ? (
        <div className="mt-8">
          <OperatorPicker
            requestId={request._id}
            operators={operators}
            buttonLabel="Approve and assign"
          >
            <RejectRequest id={request._id} />
          </OperatorPicker>
        </div>
      ) : (
        (request.operator || request.canDelete) && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-5">
            {request.operator ? (
              <OperatorInfo operator={request.operator} />
            ) : (
              <p className="text-[0.95rem] text-muted-foreground">No operator was assigned</p>
            )}
            {canChange && (
              <div className="flex flex-wrap gap-2">
                <ChangeOperator
                  requestId={request._id}
                  isScheduled={request.status === 'SCHEDULED'}
                  operators={operators.filter((item) => item._id !== request.operatorId)}
                />
                <ConfirmButton
                  label="Cancel pickup"
                  title="Cancel this pickup?"
                  text={`${request.requestNumber} will be closed and nobody will come. You cannot undo it.`}
                  method="PATCH"
                  path={`/admin/requests/${request._id}/cancel`}
                  successMessage="The pickup is cancelled."
                />
              </div>
            )}
            {request.canDelete && (
              <ConfirmButton
                label="Delete request"
                title="Delete this request?"
                text={`${request.requestNumber} will be gone for you and for the customer. You cannot undo it.`}
                method="DELETE"
                path={`/admin/requests/${request._id}`}
                successMessage="The request is deleted."
                nextPage="/admin/requests"
              />
            )}
          </div>
        )
      )}
    </section>
  );
}
