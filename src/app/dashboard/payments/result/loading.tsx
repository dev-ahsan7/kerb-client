import { Spinner } from '@/components/ui/spinner';

export default function PaymentResultLoading() {
  return (
    <div role="status" className="py-4 xl:py-12">
      <Spinner className="size-8 text-primary" />
      <p className="mt-6 text-5xl leading-[1.02] tracking-[-0.03em] sm:text-6xl">
        Checking your payment
      </p>
      <p className="mt-5 text-lg text-muted-foreground">We are asking Stripe for the result.</p>
    </div>
  );
}
