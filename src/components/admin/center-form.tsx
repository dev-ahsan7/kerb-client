'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { FormError } from '@/components/auth/form-error';
import { Field } from '@/components/shared/field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { Switch } from '@/components/ui/switch';
import { sendWithToken } from '@/lib/send-with-token';
import type { RecyclingCenter } from '@/lib/types';

type Form = { name: string; address: string; isActive: boolean };
type Errors = Partial<Record<keyof Form, string>>;

// Without a center this is the form for a new one
export function CenterForm({ center }: { center?: RecyclingCenter }) {
  const router = useRouter();
  // Only what the admin changed, everything else comes from the saved center
  const [changes, setChanges] = useState<Partial<Form>>({});
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const form: Form = {
    name: center?.name ?? '',
    address: center?.address ?? '',
    isActive: center?.isActive ?? true,
    ...changes,
  };

  // Next.js keeps this page in the background, so forget the changes when the admin leaves
  useEffect(
    () => () => {
      setChanges({});
      setErrors({});
      setFormError('');
    },
    [],
  );

  const updateForm = (newChanges: Partial<Form>) => {
    setChanges({ ...changes, ...newChanges });
    const [field] = Object.keys(newChanges);
    setErrors({ ...errors, [field]: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    updateForm({ [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: Errors = {};
    if (!form.name.trim()) newErrors.name = 'Please enter a name.';
    if (!form.address.trim()) newErrors.address = 'Please enter an address.';
    setErrors(newErrors);
    setFormError('');
    const firstError = Object.keys(newErrors)[0];
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }

    setIsSaving(true);
    try {
      await sendWithToken(
        center ? 'PATCH' : 'POST',
        center ? `/admin/recycling-centers/${center._id}` : '/admin/recycling-centers',
        form,
      );
      toast.success(`${form.name.trim()} is ${center ? 'saved' : 'added'}.`);
      router.push('/admin/recycling-centers');
      router.refresh();
    } catch (error) {
      setFormError((error as Error).message);
    }
    setIsSaving(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-[2rem] bg-card p-5 sm:p-8"
    >
      <FormError message={formError} />
      <Field id="name" label="Center name" error={errors.name}>
        <Input
          id="name"
          name="name"
          placeholder="Keraniganj Glass Works"
          autoComplete="off"
          maxLength={60}
          value={form.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
          aria-describedby="name-note"
        />
      </Field>
      <Field id="address" label="Address" error={errors.address}>
        <Input
          id="address"
          name="address"
          placeholder="Road, area and city"
          autoComplete="off"
          maxLength={200}
          value={form.address}
          onChange={handleChange}
          aria-invalid={Boolean(errors.address)}
          aria-describedby="address-note"
        />
      </Field>

      <div className="flex items-center justify-between gap-5 rounded-2xl bg-muted p-4 sm:px-5">
        <div>
          <Label htmlFor="active">Active</Label>
          <p id="active-note" className="mt-1 text-sm leading-5 text-muted-foreground">
            {form.isActive
              ? 'Operators can choose it when they sort waste.'
              : 'Hidden from operators. Old records stay the same.'}
          </p>
        </div>
        <Switch
          id="active"
          checked={form.isActive}
          onCheckedChange={(isActive) => updateForm({ isActive })}
          aria-describedby="active-note"
        />
      </div>

      <Button type="submit" size="lg" disabled={isSaving}>
        {isSaving && <Spinner />}
        {center ? 'Save changes' : 'Add center'}
      </Button>
    </form>
  );
}
