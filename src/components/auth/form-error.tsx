import { CircleAlert } from 'lucide-react';

export function FormError({ message }: { message: string }) {
  if (!message) return null;

  return (
    <p
      role="alert"
      className="flex animate-in gap-3 rounded-2xl bg-destructive/10 px-4 py-3 leading-6 text-destructive duration-300 fade-in-0 slide-in-from-top-2"
    >
      <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
      {message}
    </p>
  );
}
