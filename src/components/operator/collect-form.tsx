'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { FormError } from '@/components/auth/form-error';
import { PhotoUpload } from '@/components/pickup/photo-upload';
import { Field } from '@/components/shared/field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import { formatPrice, formatWeight } from '@/lib/format';
import { getToday, getTotal, maxWeight, minFee } from '@/lib/pickup';
import { sendWithToken } from '@/lib/send-with-token';
import type { CollectionRequest } from '@/lib/types';

type Form = { date: string; photo: string; notes: string };

// 0 is fine here, the customer may not have had this type after all
const isRealWeight = (weight: string) =>
  weight.trim() !== '' && Number(weight) >= 0 && Number(weight) <= maxWeight;

export function CollectForm({ request }: { request: CollectionRequest }) {
  const router = useRouter();
  // Only what the operator typed, everything else comes from the saved request
  const [newWeights, setNewWeights] = useState<Record<string, string>>({});
  const [changes, setChanges] = useState<Partial<Form>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const form = {
    date: request.collectionDate ?? getToday(),
    photo: request.proofImage ?? '',
    notes: request.collectionNotes ?? '',
    ...changes,
  };
  const rows = request.items.map((item) => ({
    ...item,
    weight: newWeights[item._id] ?? item.actualWeight?.toString() ?? '',
  }));
  // Only to show it, the server calculates the fee that counts
  const sum = rows.reduce(
    (total, row) => total + (isRealWeight(row.weight) ? Number(row.weight) * row.pricePerKg : 0),
    0,
  );

  // Next.js keeps this page in the background, so forget the changes when the operator leaves
  useEffect(
    () => () => {
      setNewWeights({});
      setChanges({});
      setErrors({});
      setFormError('');
    },
    [],
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    rows.forEach((row) => {
      if (!isRealWeight(row.weight)) {
        newErrors[row._id] = `Please enter a weight from 0 to ${formatWeight(maxWeight)}.`;
      }
    });
    if (!form.date) newErrors.date = 'Please choose the day.';
    setErrors(newErrors);
    setFormError('');
    const firstError = Object.keys(newErrors)[0];
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }

    setIsSaving(true);
    try {
      await sendWithToken('PATCH', `/operator/requests/${request._id}/collect`, {
        weights: Object.fromEntries(rows.map((row) => [row._id, Number(row.weight)])),
        collectionDate: form.date,
        proofImage: form.photo,
        collectionNotes: form.notes,
      });
      toast.success('The weights are saved. Check the final fee.');
      router.refresh();
    } catch (error) {
      setFormError((error as Error).message);
    }
    setIsSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6">
      <FormError message={formError} />
      <ul className="divide-y border-y">
        {rows.map((row) => (
          <li
            key={row._id}
            className="grid grid-cols-[1fr_8.5rem] items-center gap-x-4 gap-y-2 py-4 sm:grid-cols-[1fr_9rem_6rem]"
          >
            <label htmlFor={row._id} className="min-w-0">
              <span className="block font-medium">{row.name}</span>
              <span className="mt-0.5 block text-sm text-muted-foreground">
                Estimate {formatWeight(row.estimatedWeight)},{' '}
                <span className="whitespace-nowrap">{formatPrice(row.pricePerKg)} per kg</span>
              </span>
            </label>
            <div className="relative">
              <Input
                id={row._id}
                inputMode="decimal"
                autoComplete="off"
                maxLength={7}
                value={row.weight}
                onChange={(e) => {
                  setNewWeights({ ...newWeights, [row._id]: e.target.value.replace(',', '.') });
                  setErrors({ ...errors, [row._id]: '' });
                }}
                aria-invalid={Boolean(errors[row._id])}
                aria-describedby={`${row._id}-note`}
                className="pr-10 text-right tabular-nums"
              />
              <span
                className="pointer-events-none absolute top-2.5 right-3.5 text-muted-foreground"
                aria-hidden
              >
                kg
              </span>
            </div>
            <p className="text-right tabular-nums max-sm:hidden">
              {isRealWeight(row.weight) && formatPrice(Number(row.weight) * row.pricePerKg)}
            </p>
            <p
              id={`${row._id}-note`}
              className="col-span-full text-sm text-destructive empty:hidden sm:text-right"
            >
              {errors[row._id]}
            </p>
          </li>
        ))}
      </ul>

      <div className="flex items-baseline justify-between gap-4 pt-5 pb-8" aria-live="polite">
        <p className="text-muted-foreground">
          Final fee
          {sum > 0 && sum < minFee && (
            <span className="block text-sm">{formatPrice(sum)} is under the minimum fee</span>
          )}
        </p>
        <p className="text-4xl tracking-[-0.04em] tabular-nums">
          {formatPrice(getTotal(sum))}
        </p>
      </div>

      <div className="grid gap-x-8 gap-y-5 md:grid-cols-2">
        <div className="space-y-5">
          <Field id="date" label="Collected on" error={errors.date}>
            <Input
              id="date"
              type="date"
              max={getToday()}
              value={form.date}
              onChange={(e) => {
                setChanges({ ...changes, date: e.target.value });
                setErrors({ ...errors, date: '' });
              }}
              aria-invalid={Boolean(errors.date)}
              aria-describedby="date-note"
            />
          </Field>
          <Field id="notes" label="Notes for the customer (optional)">
            <Textarea
              id="notes"
              rows={3}
              maxLength={500}
              placeholder="One bag was wet, so we dried it first"
              value={form.notes}
              onChange={(e) => setChanges({ ...changes, notes: e.target.value })}
            />
          </Field>
        </div>
        <div className="space-y-2">
          <p className="text-sm leading-none font-medium">Photo of the waste (optional)</p>
          <PhotoUpload
            id="photo"
            value={form.photo}
            onChange={(photo) => setChanges((current) => ({ ...current, photo }))}
          />
        </div>
      </div>

      <Button type="submit" size="lg" className="mt-6" disabled={isSaving}>
        {isSaving && <Spinner />}
        Save weights
      </Button>
    </form>
  );
}
