'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { FormError } from '@/components/auth/form-error';
import { Field } from '@/components/shared/field';
import { Slider } from '@/components/shared/slider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import { formatWeight } from '@/lib/format';
import { sendWithToken } from '@/lib/send-with-token';
import type { CenterChoice, RequestItem } from '@/lib/types';

type SortFormProps = { requestId: string; item: RequestItem; centers: CenterChoice[] };

type Form = { recyclable: string; rest: string; centerId: string; notes: string };

// Keeps two decimals, like the server
const round = (number: number) => Math.round(number * 100) / 100;

// Splits the weight of one waste type in two, the parts always add up
export function SortForm({ requestId, item, centers }: SortFormProps) {
  const router = useRouter();
  // Only what the operator changed, everything else comes from the saved request
  const [changes, setChanges] = useState<Partial<Form>>({});
  const [error, setError] = useState('');
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const total = item.actualWeight ?? 0;
  const form = {
    recyclable: item.recyclableWeight?.toString() ?? '',
    rest: item.nonRecyclableWeight?.toString() ?? '',
    // A center that is not active any more has to be chosen again
    centerId: centers.find((center) => center._id === item.recyclingCenterId)?._id ?? '',
    notes: item.processingNotes ?? '',
    ...changes,
  };
  const isPart = (weight: string) =>
    weight.trim() !== '' && Number(weight) >= 0 && Number(weight) <= total;
  const isSet = isPart(form.recyclable);
  const percent = isSet ? Math.round((Number(form.recyclable) / total) * 100) : 0;

  // Next.js keeps this page in the background, so forget the changes when the operator leaves
  useEffect(
    () => () => {
      setChanges({});
      setError('');
      setFormError('');
    },
    [],
  );

  // The other weight is always what is left
  const getRest = (weight: string) =>
    isPart(weight) ? round(total - round(Number(weight))).toString() : '';

  const changeWeights = (weights: { recyclable: string; rest: string }) => {
    setChanges({ ...changes, ...weights });
    setError('');
  };

  const handleSlide = (newPercent: number) => {
    const recyclable = round((total * newPercent) / 100).toString();
    changeWeights({ recyclable, rest: getRest(recyclable) });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const details = e.currentTarget.closest('details');
    setFormError('');
    if (!isSet) {
      setError(`Please enter a weight from 0 to ${formatWeight(total)}.`);
      document.getElementById(`recyclable-${item._id}`)?.focus();
      return;
    }

    setIsSaving(true);
    try {
      const recyclable = round(Number(form.recyclable));
      await sendWithToken('PATCH', `/operator/requests/${requestId}/items/${item._id}/recycling`, {
        recyclableWeight: recyclable,
        nonRecyclableWeight: round(total - recyclable),
        recyclingCenterId: form.centerId,
        processingNotes: form.notes,
      });
      toast.success(`${item.name} is sorted.`);
      if (details) details.open = false;
      router.refresh();
    } catch (error) {
      setFormError((error as Error).message);
    }
    setIsSaving(false);
  };

  const weightInputs = [
    {
      id: `recyclable-${item._id}`,
      label: 'Recyclable',
      value: form.recyclable,
      onChange: (value: string) =>
        changeWeights({ recyclable: value, rest: getRest(value) }),
    },
    {
      id: `rest-${item._id}`,
      label: 'Not recyclable',
      value: form.rest,
      onChange: (value: string) =>
        changeWeights({ recyclable: getRest(value), rest: value }),
    },
  ];

  return (
    <form onSubmit={handleSubmit} noValidate className="px-4 pt-2 pb-5 sm:px-6 sm:pb-6">
      <FormError message={formError} />
      <div className="grid gap-x-10 gap-y-6 xl:grid-cols-2">
        <div>
          <p className="text-4xl leading-none tracking-[-0.04em] tabular-nums sm:text-5xl">
            {isSet ? `${percent}% recyclable` : `${formatWeight(total)} to sort`}
          </p>
          <Slider
            label={`Recyclable part of ${item.name}`}
            valueText={isSet ? `${percent}%, ${form.recyclable} kg` : 'Not set yet'}
            value={percent}
            min={0}
            max={100}
            onChange={handleSlide}
          />
          <div className="mt-5 grid grid-cols-2 gap-3">
            {weightInputs.map((input) => (
              <Field key={input.id} id={input.id} label={input.label}>
                <div className="relative">
                  <Input
                    id={input.id}
                    inputMode="decimal"
                    autoComplete="off"
                    maxLength={7}
                    value={input.value}
                    onChange={(e) => input.onChange(e.target.value.replace(',', '.'))}
                    aria-invalid={Boolean(error)}
                    aria-describedby={`weights-${item._id}`}
                    className="pr-10 tabular-nums"
                  />
                  <span
                    className="pointer-events-none absolute top-2.5 right-3.5 text-muted-foreground"
                    aria-hidden
                  >
                    kg
                  </span>
                </div>
              </Field>
            ))}
          </div>
          <p id={`weights-${item._id}`} className="mt-2 text-sm text-destructive empty:hidden">
            {error}
          </p>
        </div>

        <div className="space-y-5">
          <Field id={`center-${item._id}`} label="Recycling center (optional)">
            <NativeSelect
              id={`center-${item._id}`}
              value={form.centerId}
              onChange={(e) => setChanges({ ...changes, centerId: e.target.value })}
              className="w-full"
            >
              <NativeSelectOption value="">No center</NativeSelectOption>
              {centers.map((center) => (
                <NativeSelectOption key={center._id} value={center._id}>
                  {center.name}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </Field>
          <Field id={`notes-${item._id}`} label="Notes (optional)">
            <Textarea
              id={`notes-${item._id}`}
              rows={3}
              maxLength={500}
              placeholder="Two bottles still had oil in them"
              value={form.notes}
              onChange={(e) => setChanges({ ...changes, notes: e.target.value })}
            />
          </Field>
        </div>
      </div>

      <Button type="submit" size="lg" className="mt-6" disabled={isSaving}>
        {isSaving && <Spinner />}
        Save {item.name}
      </Button>
    </form>
  );
}
