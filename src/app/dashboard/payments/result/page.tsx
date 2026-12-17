import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { PayButton } from '@/components/payments/pay-button';
import { Receipt } from '@/components/payments/receipt';
import { Button } from '@/components/ui/button';
import { getPaymentResult } from '@/lib/api';

export const metadata: Metadata = { title: 'Payment result' };

const messages: Record<string, { title: string; text: string }> = {
  PAID: {
    title: 'Paid, thank you',
    text: 'We sort your waste next. Your recycling summary will show up in the request.',
  },
  FAILED: {
    title: 'The payment did not go through',
    text: 'Your request stays open, so you can try again with any card.',
  },
  CANCELLED: {
    title: 'You have not paid yet',
    text: 'Nothing was charged. You can pay whenever you are ready.',
  },
  PENDING: {
    title: 'Stripe is still checking',
    text: 'This can take a minute. Reload this page to see the result.',
  },
};

// Stripe sends the customer back to this page
export default async function PaymentResultPage({
  searchParams,
}: PageProps<'/dashboard/payments/result'>) {
  const { session_id: sessionId, request: requestId } = await searchParams;
  if (typeof sessionId !== 'string' && typeof requestId !== 'string') {
    redirect('/dashboard/payments');
  }

  const payment = await getPaymentResult(
    typeof sessionId === 'string' ? { sessionId } : { requestId: String(requestId) },
  );
  const { title, text } = messages[payment.status];
  const canRetry = payment.status === 'FAILED' || payment.status === 'CANCELLED';

  return (
    <div className="grid items-start gap-10 py-4 xl:grid-cols-[1fr_26rem] xl:gap-16 xl:py-12">
      <div>
        <h1 className="max-w-lg text-5xl leading-[1.02] sm:text-6xl">{title}</h1>
        {payment.status === 'FAILED' && <p className="mt-5 text-lg">{payment.failReason}</p>}
        <p className="mt-5 max-w-md text-lg leading-8 text-muted-foreground">{text}</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {canRetry && <PayButton requestId={payment.requestId} paymentStatus={payment.status} />}
          <Button
            size="lg"
            variant={canRetry ? 'outline' : 'default'}
            render={<Link href={`/dashboard/requests/${payment.requestId}`} />}
            nativeButton={false}
          >
            View request
          </Button>
          <Button
            size="lg"
            variant="outline"
            render={<Link href="/dashboard/payments" />}
            nativeButton={false}
          >
            All payments
          </Button>
        </div>
      </div>

      <div className="w-full max-w-104">
        <div className="relative z-10 h-3 rounded-full bg-forest" />
        <div className="-mt-2 overflow-hidden px-3 drop-shadow-sm">
          <div className="receipt-print">
            <Receipt payment={payment} />
          </div>
        </div>
      </div>
    </div>
  );
}
