'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { sendWithToken } from '@/lib/send-with-token';

export function ConfirmFee({ id }: { id: string }) {
  const router = useRouter();
  const [isSending, setIsSending] = useState(false);

  const handleConfirm = async () => {
    setIsSending(true);
    try {
      await sendWithToken('PATCH', `/operator/requests/${id}/confirm-fee`);
      toast.success('The customer can pay now.');
    } catch (error) {
      toast.error((error as Error).message);
    }
    setIsSending(false);
    router.refresh();
  };

  return (
    <Button size="lg" className="mt-8" onClick={handleConfirm} disabled={isSending}>
      {isSending && <Spinner />}
      Confirm the fee
    </Button>
  );
}
