import { formatDay } from '@/lib/format';
import { getToday } from '@/lib/pickup';

// Dates are text like 2026-12-20, the same as in the database
const addDays = (date: string, days: number) => {
  const newDate = new Date(date);
  newDate.setUTCDate(newDate.getUTCDate() + days);
  return newDate.toISOString().slice(0, 10);
};

const formatMonth = (date: string) =>
  new Date(date).toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' });

type DatePickerProps = {
  value: string;
  error?: string;
  onChange: (date: string) => void;
  // Operators can also choose today
  withToday?: boolean;
};

// Five weeks, starting with this one. The next four weeks can be booked.
export function DatePicker({ value, error, onChange, withToday = false }: DatePickerProps) {
  const today = getToday();
  const sunday = addDays(today, -new Date(today).getUTCDay());
  const days = Array.from({ length: 35 }, (_, index) => addDays(sunday, index));
  const lastDay = addDays(today, 28);

  return (
    <fieldset>
      <legend className="text-sm leading-none font-medium">Pickup day</legend>
      <div className="mt-3 grid grid-cols-7 text-center">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <span key={day} className="pb-2 text-xs text-muted-foreground" aria-hidden>
            {day}
          </span>
        ))}
        {days.map((day, index) => {
          const isOpen = (withToday ? day >= today : day > today) && day <= lastDay;
          const isFirst = index === 0 || day.endsWith('-01');
          return (
            <label
              key={day}
              className={`relative grid h-12 place-items-center rounded-2xl tabular-nums transition-colors duration-300 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50 ${
                value === day ? 'bg-primary text-primary-foreground' : ''
              } ${isOpen ? 'cursor-pointer' : 'text-muted-foreground/60'} ${
                isOpen && value !== day ? 'hover:bg-secondary' : ''
              }`}
            >
              <input
                type="radio"
                name="preferredDate"
                value={day}
                checked={value === day}
                disabled={!isOpen}
                onChange={() => onChange(day)}
                aria-label={formatDay(day)}
                data-invalid={Boolean(error)}
                className="sr-only"
              />
              {Number(day.slice(8))}
              {isFirst && <span className="absolute bottom-0.5 text-[0.65rem]">{formatMonth(day)}</span>}
            </label>
          );
        })}
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </fieldset>
  );
}
