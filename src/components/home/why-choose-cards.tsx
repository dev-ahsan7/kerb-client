import { Check } from 'lucide-react';
import { formatPrice } from '@/lib/format';

// Small examples of what customers see in their dashboard

export function TimeCard() {
  const slots = ['8:00 AM - 11:00 AM', '11:00 AM - 2:00 PM', '2:00 PM - 5:00 PM'];

  return (
    <>
      <p className="font-medium">Pickup on Tuesday</p>
      <div className="mt-4 space-y-2 text-[0.95rem]">
        {slots.map((slot, index) => (
          <div
            key={slot}
            className={`flex h-11 items-center justify-between rounded-xl px-4 ${
              index === 0 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}
          >
            {slot}
            {index === 0 && <Check className="size-4.5" />}
          </div>
        ))}
      </div>
    </>
  );
}

export function OperatorCard() {
  return (
    <>
      <div className="flex items-center gap-4">
        <span className="grid size-13 place-items-center rounded-full bg-signal font-medium text-forest">
          RH
        </span>
        <div>
          <p className="text-lg font-medium">Rafiq Hasan</p>
          <p className="text-[0.95rem] text-muted-foreground">Your operator</p>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between rounded-xl bg-muted px-4 py-3 text-[0.95rem]">
        <span>Tuesday, 8:00 AM</span>
        <span className="font-medium text-primary">Confirmed</span>
      </div>
    </>
  );
}

export function WeightCard() {
  return (
    <>
      <div className="flex justify-between text-[0.95rem] text-muted-foreground">
        <span>Your estimate, 12 kg</span>
        <span className="line-through">{formatPrice(300)}</span>
      </div>
      <div className="mt-4 flex items-end justify-between border-t pt-4">
        <div>
          <p className="text-[0.95rem] text-muted-foreground">On the scale</p>
          <p className="mt-1 text-4xl tracking-[-0.04em]">10 kg</p>
        </div>
        <div className="text-right">
          <p className="text-[0.95rem] text-muted-foreground">You pay</p>
          <p className="mt-1 text-4xl tracking-[-0.04em]">{formatPrice(250)}</p>
        </div>
      </div>
    </>
  );
}

export function RecyclingCard() {
  return (
    <>
      <p className="text-[0.95rem] text-muted-foreground">Recycled from your pickup</p>
      <p className="mt-1 text-4xl tracking-[-0.04em]">8.5 of 10 kg</p>
      <div className="mt-5 flex h-11 gap-1">
        <div className="w-[85%] rounded-xl bg-primary" />
        <div className="flex-1 rounded-xl bg-signal" />
      </div>
      <div className="mt-3 flex justify-between text-sm">
        <span>8.5 kg recycled</span>
        <span className="text-muted-foreground">1.5 kg not</span>
      </div>
    </>
  );
}
