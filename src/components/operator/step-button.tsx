'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { sendWithToken } from '@/lib/send-with-token';

type StepButtonProps = {
  label: string;
  path: string;
  successMessage: string;
  className?: string;
};

// Moves a request to its next step
export function StepButton({ label, path, successMessage, className }: StepButtonProps) {
  const router = useRouter();
  const [isSending, setIsSending] = useState(false);

  const handleClick = async () => {
    setIsSending(true);
    try {
      await sendWithToken('PATCH', path);
      toast.success(successMessage);
    } catch (error) {
      toast.error((error as Error).message);
    }
    setIsSending(false);
    router.refresh();
  };

  return (
    <Button size="lg" className={className} onClick={handleClick} disabled={isSending}>
      {isSending && <Spinner />}
      {label}
    </Button>
  );
}
