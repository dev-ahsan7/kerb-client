import { getRecycledPercent } from '@/lib/requests';
import type { RequestItem } from '@/lib/types';

// Green is the recycled part. The numbers are always written next to it
export function RecycledBar({ item, className = '' }: { item: RequestItem; className?: string }) {
  const percent = getRecycledPercent(item);

  return (
    <div className={`flex h-3 gap-0.5 overflow-hidden rounded-full ${className}`} aria-hidden>
      {percent > 0 && <div className="bg-primary" style={{ width: `${percent}%` }} />}
      {percent < 100 && <div className="flex-1 bg-[#c3cfbd]" />}
    </div>
  );
}
