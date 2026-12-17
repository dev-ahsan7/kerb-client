'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { Receipt } from '@/components/payments/receipt';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import type { Payment } from '@/lib/types';

export function PaymentDetails({ payment }: { payment: Payment }) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        View Details
        <span className="sr-only"> of {payment.requestNumber}</span>
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        // A long receipt opens at the top, not at the buttons
        initialFocus={titleRef}
        className="gap-4 rounded-none bg-transparent p-0 text-base ring-0"
      >
        <DialogTitle ref={titleRef} tabIndex={-1} className="sr-only">
          Payment details
        </DialogTitle>
        <Receipt payment={payment} />
        <div className="grid grid-cols-2 gap-2">
          <DialogClose render={<Button size="lg" variant="outline" className="border-0" />}>
            Close
          </DialogClose>
          <Button
            size="lg"
            variant="signal"
            render={<Link href={`/dashboard/requests/${payment.requestId}`} />}
            nativeButton={false}
          >
            View request
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
