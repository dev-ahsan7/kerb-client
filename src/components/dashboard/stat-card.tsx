import type { LucideIcon } from 'lucide-react';

type StatCardProps = {
  label: string;
  value: string | number;
  icon: LucideIcon;
  className?: string;
};

export function StatCard({ label, value, icon: Icon, className = 'bg-card' }: StatCardProps) {
  return (
    <div className={`flex min-h-36 flex-col justify-between rounded-3xl p-5 sm:p-6 ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm sm:text-[0.95rem]">{label}</p>
        <Icon className="size-5 shrink-0 max-[22rem]:hidden" strokeWidth={1.6} aria-hidden />
      </div>
      <p className="text-3xl tracking-[-0.04em] sm:text-4xl">{value}</p>
    </div>
  );
}
