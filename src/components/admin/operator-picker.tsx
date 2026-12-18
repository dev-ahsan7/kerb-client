'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { sendWithToken } from '@/lib/send-with-token';
import type { OperatorChoice } from '@/lib/types';

type OperatorPickerProps = {
  requestId: string;
  operators: OperatorChoice[];
  buttonLabel: string;
  onDone?: () => void;
  // More buttons next to the main one
  children?: React.ReactNode;
};

const getWork = ({ pickups }: OperatorChoice) => {
  if (pickups === 0) return 'Free that day';
  return `${pickups} ${pickups === 1 ? 'pickup' : 'pickups'} that day`;
};

export function OperatorPicker(props: OperatorPickerProps) {
  const { requestId, operators, buttonLabel, onDone, children } = props;
  const router = useRouter();
  const [operatorId, setOperatorId] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!operatorId) {
      setError('Please choose an operator.');
      return;
    }
    setIsSending(true);
    try {
      const request = await sendWithToken('PATCH', `/admin/requests/${requestId}/assign`, {
        operatorId,
      });
      toast.success(`${request.operator.name} has this pickup now.`);
      onDone?.();
    } catch (error) {
      toast.error((error as Error).message);
    }
    setIsSending(false);
    // Also after an error, because the status may have changed
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <fieldset aria-describedby={error ? 'operator-error' : undefined}>
        <legend className="sr-only">Operator</legend>
        {operators.length === 0 && <p>There is no active operator to choose.</p>}
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(13rem,100%),1fr))] gap-2">
          {operators.map((operator) => {
            const isSelected = operator._id === operatorId;
            return (
              <label
                key={operator._id}
                className={`flex cursor-pointer items-center gap-3 rounded-3xl border p-3 transition-colors duration-300 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50 ${
                  isSelected
                    ? 'border-forest bg-forest text-white'
                    : 'bg-card text-foreground hover:border-primary/60'
                }`}
              >
                <input
                  type="radio"
                  name="operator"
                  value={operator._id}
                  checked={isSelected}
                  onChange={() => {
                    setOperatorId(operator._id);
                    setError('');
                  }}
                  className="sr-only"
                />
                <span
                  className={`grid size-11 shrink-0 place-items-center rounded-full text-lg transition-colors duration-300 ${
                    isSelected ? 'bg-signal text-forest' : 'bg-secondary'
                  }`}
                >
                  {isSelected ? (
                    <Check className="size-5" strokeWidth={2.5} aria-hidden />
                  ) : (
                    operator.name.charAt(0)
                  )}
                </span>
                <span className="min-w-0 leading-tight">
                  <span className="block truncate font-medium">{operator.name}</span>
                  <span className="mt-1 block text-sm opacity-70">{getWork(operator)}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      {error && (
        <p id="operator-error" role="alert" className="mt-3 text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="mt-6 flex flex-wrap gap-2">
        <Button type="submit" size="lg" disabled={isSending || operators.length === 0}>
          {isSending && <Spinner />}
          {buttonLabel}
        </Button>
        {children}
      </div>
    </form>
  );
}
