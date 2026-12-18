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
import { Textarea } from '@/components/ui/textarea';
import { sendWithToken } from '@/lib/send-with-token';
import type { Area } from '@/lib/types';

type Form = {
  name: string;
  city: string;
  description: string;
  isActive: boolean;
};
type Errors = Partial<Record<keyof Form, string>>;

const getErrors = (form: Form) => {
  const errors: Errors = {};
  if (!form.name.trim()) errors.name = 'Please enter a name.';
  if (!form.city.trim()) errors.city = 'Please enter a city or district.';
  if (!form.description.trim()) errors.description = 'Please enter a short description.';
  return errors;
};

type AreaFormProps = {
  // Empty for a new area
  area?: Area;
  cities: string[];
  children?: React.ReactNode;
};

export function AreaForm({ area, cities, children }: AreaFormProps) {
  const router = useRouter();
  // Only what the admin changed, everything else comes from the saved area
  const [changes, setChanges] = useState<Partial<Form>>({});
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const form: Form = {
    name: area?.name ?? '',
    city: area?.city ?? '',
    description: area?.description ?? '',
    isActive: area?.isActive ?? true,
    ...changes,
  };
  const name = form.name.trim();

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    updateForm({ [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors = getErrors(form);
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
        area ? 'PATCH' : 'POST',
        area ? `/admin/areas/${area._id}` : '/admin/areas',
        form,
      );
      toast.success(area ? `${name} is saved.` : `${name} is added.`);
      router.push('/admin/areas');
      router.refresh();
    } catch (error) {
      setFormError((error as Error).message);
    }
    setIsSaving(false);
  };

  return (
    <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[1fr_24rem]">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-[2rem] bg-card p-5 sm:p-8"
      >
        {/* Suggestions for the city, a new one can be typed too */}
        <datalist id="cities">
          {cities.map((city) => (
            <option key={city} value={city} />
          ))}
        </datalist>
        <FormError message={formError} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="name" label="Area name" error={errors.name}>
            <Input
              id="name"
              name="name"
              placeholder="Banani"
              autoComplete="off"
              maxLength={40}
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby="name-note"
            />
          </Field>
          <Field id="city" label="City or district" error={errors.city}>
            <Input
              id="city"
              name="city"
              list="cities"
              placeholder="Dhaka"
              autoComplete="off"
              maxLength={40}
              value={form.city}
              onChange={handleChange}
              aria-invalid={Boolean(errors.city)}
              aria-describedby="city-note"
            />
          </Field>
        </div>

        <Field
          id="description"
          label="Short description"
          error={errors.description}
          hint="Name the roads and blocks. Customers can search for them."
        >
          <Textarea
            id="description"
            name="description"
            rows={3}
            maxLength={200}
            placeholder="Road 1 to 28, Kemal Ataturk Avenue and the lake side."
            value={form.description}
            onChange={handleChange}
            aria-invalid={Boolean(errors.description)}
            aria-describedby="description-note"
          />
        </Field>

        <div className="flex items-center justify-between gap-5 rounded-2xl bg-muted p-4 sm:px-5">
          <div>
            <Label htmlFor="active">Active</Label>
            <p id="active-note" className="mt-1 text-sm leading-5 text-muted-foreground">
              {form.isActive
                ? 'Customers can choose it in a new request.'
                : 'Hidden from customers. Old requests stay the same.'}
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
          {area ? 'Save changes' : 'Add area'}
        </Button>
      </form>

      <div className="grid items-start gap-4 md:grid-cols-2 xl:sticky xl:top-22 xl:grid-cols-1">
        {/* The same answer customers get in the area search on the home page */}
        <section className="rounded-[2rem] bg-secondary p-5 sm:p-6">
          <h2 className="text-lg">On the website</h2>
          <div
            className={`mt-4 rounded-3xl bg-card p-5 transition-opacity duration-500 ${
              form.isActive ? '' : 'opacity-50'
            }`}
          >
            <p className="break-words text-muted-foreground">{form.city.trim() || 'City'}</p>
            <p className="mt-2 -ml-1 w-fit max-w-full rounded-[1.75rem] bg-signal px-4 py-1.5 text-[1.75rem] leading-tight tracking-[-0.04em] break-words">
              {name || 'Area name'}
            </p>
            <p className="mt-6 font-medium break-words">
              Yes, we cover {name || 'this area'}
            </p>
            <p className="mt-1 leading-7 break-words text-muted-foreground">
              {form.description.trim() || 'The description shows here.'}
            </p>
          </div>
        </section>
        {children}
      </div>
    </div>
  );
}
