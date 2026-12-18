import { Phone } from 'lucide-react';
import type { Person } from '@/lib/types';

export function OperatorInfo({ operator }: { operator: Person }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-11 place-items-center rounded-full bg-primary text-lg text-white">
        {operator.name.charAt(0)}
      </span>
      <div className="text-[0.95rem] leading-tight">
        <p>{operator.name}</p>
        {operator.phone && (
          <a
            href={`tel:${operator.phone.replaceAll(' ', '')}`}
            className="mt-1 flex items-center gap-1.5 rounded-sm text-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Phone className="size-3.5" aria-hidden />
            {operator.phone}
          </a>
        )}
      </div>
    </div>
  );
}
