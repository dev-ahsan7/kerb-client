import { timeSlots } from '@/lib/pickup';

type TimeSlotsProps = { value: string; error?: string; onChange: (slot: string) => void };

export function TimeSlots({ value, error, onChange }: TimeSlotsProps) {
  return (
    <fieldset>
      <legend className="text-sm leading-none font-medium">Time</legend>
      <div className="mt-3 space-y-2">
        {timeSlots.map((slot) => (
          <label
            key={slot}
            className={`flex h-11 cursor-pointer items-center justify-center rounded-xl border text-[0.95rem] transition-colors duration-300 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50 ${
              value === slot
                ? 'border-primary bg-primary text-primary-foreground'
                : 'hover:border-primary/50'
            }`}
          >
            <input
              type="radio"
              name="timeSlot"
              value={slot}
              checked={value === slot}
              onChange={() => onChange(slot)}
              data-invalid={Boolean(error)}
              className="sr-only"
            />
            {slot}
          </label>
        ))}
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </fieldset>
  );
}
