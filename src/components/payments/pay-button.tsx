'use client';
import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { sendWithToken } from '@/lib/send-with-token';

type PayButtonProps = { requestId: string; paymentStatus: string };

const labels: Record<string, string> = {
  PENDING: 'Continue payment',
  FAILED: 'Try Again',
};

export function PayButton({ requestId, paymentStatus }: PayButtonProps) {
  const [isOpening, setIsOpening] = useState(false);

  // The browser can bring this page back exactly as it was left
  useEffect(() => {
    const handleShow = () => setIsOpening(false);
    window.addEventListener('pageshow', handleShow);
    return () => window.removeEventListener('pageshow', handleShow);
  }, []);

  const handlePay = async () => {
    setIsOpening(true);
    try {
      const { url } = await sendWithToken('POST', '/payments', { requestId });
      window.location.assign(url);
    } catch (error) {
      toast.error((error as Error).message);
      setIsOpening(false);
    }
  };

  return (
    <Button size="lg" onClick={handlePay} disabled={isOpening}>
      {isOpening ? 'Opening Stripe' : (labels[paymentStatus] ?? 'Pay Now')}
      {isOpening ? (
        <Spinner />
      ) : (
        <ArrowRight
          className="transition-transform duration-300 group-hover/button:translate-x-1"
          aria-hidden
        />
      )}
    </Button>
  );
}
