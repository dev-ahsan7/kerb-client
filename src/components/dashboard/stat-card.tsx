import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';

type StatCardProps = {
  label: string;
  value: string | number;
  icon: LucideIcon;
  className?: string;
  href?: string;
};

export function StatCard(props: StatCardProps) {
  const { label, value, icon: Icon, className = 'bg-card', href } = props;

  return (
    <div className={`relative flex min-h-36 flex-col justify-between rounded-3xl p-5 sm:p-6 ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm sm:text-[0.95rem]">
          {href ? (
            // The link covers the whole card
            <Link
              href={href}
              className="underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-3xl hover:underline focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
            >
              {label}
            </Link>
          ) : (
            label
          )}
        </p>
        <Icon className="size-5 shrink-0 max-[22rem]:hidden" strokeWidth={1.6} aria-hidden />
      </div>
      <p className="text-3xl tracking-[-0.04em] sm:text-4xl">{value}</p>
    </div>
  );
}
