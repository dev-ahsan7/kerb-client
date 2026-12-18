'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { FormError } from '@/components/auth/form-error';
import { CategoryCard } from '@/components/categories/category-card';
import { PhotoUpload } from '@/components/pickup/photo-upload';
import { Field } from '@/components/shared/field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { sendWithToken } from '@/lib/send-with-token';
import type { Category } from '@/lib/types';

const emptyForm = {
  name: '',
  description: '',
  image: '',
  price: '',
  examples: '',
  isActive: true,
};

type Form = typeof emptyForm;
type Errors = Partial<Record<keyof Form, string>>;

// "Jars, Bottles" becomes ['Jars', 'Bottles']
const getExamples = (text: string) =>
  text
    .split(',')
    .map((example) => example.trim())
    .filter(Boolean);

const getErrors = (form: Form) => {
  const errors: Errors = {};
  const price = Number(form.price);
  const examples = getExamples(form.examples);

  if (!form.name.trim()) errors.name = 'Please enter a name.';
  if (!(price >= 1 && price <= 10000)) errors.price = 'Please enter a price from ৳1 to ৳10,000.';
  if (!form.description.trim()) errors.description = 'Please enter a description.';
  if (examples.length > 12 || examples.some((example) => example.length > 40)) {
    errors.examples = 'Please enter up to 12 short examples, with a comma between them.';
  }
  if (!form.image) errors.image = 'Please add a photo.';
  return errors;
};

type CategoryFormProps = {
  // Empty for a new category
  category?: Category;
  children?: React.ReactNode;
};

export function CategoryForm({ category, children }: CategoryFormProps) {
  const router = useRouter();
  // Only what the admin changed, everything else comes from the saved category
  const [changes, setChanges] = useState<Partial<Form>>({});
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const saved = category
    ? {
        ...category,
        price: String(category.pricePerKg),
        examples: category.examples.join(', '),
      }
    : emptyForm;
  const form = { ...saved, ...changes };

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
    setChanges((current) => ({ ...current, ...newChanges }));
    const [field] = Object.keys(newChanges);
    setErrors((current) => ({ ...current, [field]: '' }));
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
        category ? 'PATCH' : 'POST',
        category ? `/admin/categories/${category._id}` : '/admin/categories',
        {
          name: form.name,
          description: form.description,
          image: form.image,
          examples: getExamples(form.examples),
          pricePerKg: Number(form.price),
          isActive: form.isActive,
        },
      );
      toast.success(category ? `${form.name.trim()} is saved.` : `${form.name.trim()} is added.`);
      router.push('/admin/categories');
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
        <FormError message={formError} />
        <div className="grid gap-5 sm:grid-cols-[1fr_11rem]">
          <Field id="name" label="Name" error={errors.name}>
            <Input
              id="name"
              name="name"
              placeholder="Textiles"
              autoComplete="off"
              maxLength={40}
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby="name-note"
            />
          </Field>
          <Field id="price" label="Price per kg" error={errors.price}>
            <div className="relative">
              <span className="pointer-events-none absolute top-2.5 left-3.5 text-muted-foreground">
                ৳
              </span>
              <Input
                id="price"
                name="price"
                type="number"
                inputMode="decimal"
                min={1}
                max={10000}
                step="any"
                value={form.price}
                onChange={handleChange}
                aria-invalid={Boolean(errors.price)}
                aria-describedby="price-note"
                className="pl-8"
              />
            </div>
          </Field>
        </div>

        <Field id="description" label="Description" error={errors.description}>
          <Textarea
            id="description"
            name="description"
            rows={4}
            maxLength={300}
            placeholder="What it is, and what happens to it after we collect it"
            value={form.description}
            onChange={handleChange}
            aria-invalid={Boolean(errors.description)}
            aria-describedby="description-note"
          />
        </Field>

        <Field
          id="examples"
          label="What we take"
          error={errors.examples}
          hint="Put a comma between the examples."
        >
          <Input
            id="examples"
            name="examples"
            placeholder="Old clothes, Bed sheets, Curtains"
            autoComplete="off"
            value={form.examples}
            onChange={handleChange}
            aria-invalid={Boolean(errors.examples)}
            aria-describedby="examples-note"
          />
        </Field>

        <Field id="image" label="Photo" error={errors.image}>
          <PhotoUpload id="image" value={form.image} onChange={(image) => updateForm({ image })} />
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
          {category ? 'Save changes' : 'Add category'}
        </Button>
      </form>

      <div className="grid items-start gap-4 md:grid-cols-2 xl:sticky xl:top-22 xl:grid-cols-1">
        <section className="rounded-[2rem] bg-secondary p-5 sm:p-6">
          <h2 className="text-lg">On the website</h2>
          <div
            className={`group mt-4 flex flex-col rounded-3xl bg-card p-2.5 transition-opacity duration-500 ${
              form.isActive ? '' : 'opacity-50'
            }`}
          >
            <CategoryCard
              category={{
                name: form.name.trim() || 'Name',
                description: form.description.trim() || 'The description shows here.',
                image: form.image,
                pricePerKg: Number(form.price) || 0,
              }}
            />
          </div>
        </section>
        {children}
      </div>
    </div>
  );
}
