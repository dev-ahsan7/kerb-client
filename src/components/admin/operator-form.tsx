'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { FormError } from '@/components/auth/form-error';
import { ProfileTag } from '@/components/profile/profile-tag';
import { Field } from '@/components/shared/field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { Switch } from '@/components/ui/switch';
import { formatMonth } from '@/lib/format';
import { sendWithToken } from '@/lib/send-with-token';
import type { User } from '@/lib/types';
import { isEmail, isName, isPhone } from '@/lib/validate';

type Form = {
  name: string;
  email: string;
  phone: string;
  password: string;
  isActive: boolean;
};
type Errors = Partial<Record<keyof Form, string>>;

type OperatorFormProps = {
  // Empty for a new operator
  operator?: User;
  children?: React.ReactNode;
};

export function OperatorForm({ operator, children }: OperatorFormProps) {
  const router = useRouter();
  // Only what the admin changed, everything else comes from the saved operator
  const [changes, setChanges] = useState<Partial<Form>>({});
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const form: Form = {
    name: operator?.name ?? '',
    email: operator?.email ?? '',
    phone: operator?.phone ?? '',
    password: '',
    isActive: operator?.isActive !== false,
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

  const getErrors = () => {
    const newErrors: Errors = {};
    if (!isName(form.name)) newErrors.name = 'Please enter the full name.';
    if (!isEmail(form.email.trim())) newErrors.email = 'Please enter a valid email.';
    if (!isPhone(form.phone.trim())) newErrors.phone = 'Please enter a valid phone number.';
    // An existing operator can keep the old password
    if ((!operator || form.password) && form.password.length < 8) {
      newErrors.password = 'Please use at least 8 characters.';
    }
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors = getErrors();
    setErrors(newErrors);
    setFormError('');
    const firstError = Object.keys(newErrors)[0];
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }

    setIsSaving(true);
    try {
      const saved = await sendWithToken(
        operator ? 'PATCH' : 'POST',
        operator ? `/admin/operators/${operator._id}` : '/admin/operators',
        form,
      );
      toast.success(operator ? 'The operator is saved.' : `${saved.name} can log in now.`);
      router.push(`/admin/operators/${saved._id}`);
      router.refresh();
    } catch (error) {
      setFormError((error as Error).message);
    }
    setIsSaving(false);
  };

  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[20rem_1fr] xl:grid-cols-[24rem_1fr]">
      <ProfileTag
        name={form.name.trim()}
        phone={form.phone.trim()}
        image={operator?.image}
        since={operator ? `Operator since ${formatMonth(operator.createdAt)}` : 'New operator'}
      />

      {/* On phones the form comes first */}
      <div className="space-y-4 max-lg:order-first">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 rounded-[2rem] bg-card p-5 sm:p-8"
        >
          <FormError message={formError} />
          <Field id="name" label="Full name" error={errors.name}>
            <Input
              id="name"
              name="name"
              autoComplete="off"
              maxLength={60}
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby="name-note"
            />
          </Field>
          <div className="grid gap-5 xl:grid-cols-2">
            <Field id="email" label="Email" error={errors.email}>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="off"
                maxLength={100}
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby="email-note"
              />
            </Field>
            <Field id="phone" label="Phone number" error={errors.phone}>
              <Input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="off"
                placeholder="01700 000000"
                value={form.phone}
                onChange={handleChange}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby="phone-note"
              />
            </Field>
          </div>

          <Field
            id="password"
            label={operator ? 'New temporary password' : 'Temporary password'}
            error={errors.password}
            hint={
              operator
                ? 'Leave it empty to keep the current one. A new one logs the operator out.'
                : 'Give it to the operator yourself. You cannot see it again later.'
            }
          >
            {/* Not hidden, because the admin has to pass it on */}
            <div className="flex gap-2">
              <Input
                id="password"
                name="password"
                autoComplete="off"
                spellCheck={false}
                maxLength={128}
                value={form.password}
                onChange={handleChange}
                aria-invalid={Boolean(errors.password)}
                aria-describedby="password-note"
              />
              <Button
                type="button"
                variant="outline"
                className="h-11"
                onClick={() => updateForm({ password: crypto.randomUUID().slice(0, 13) })}
              >
                Generate
              </Button>
            </div>
          </Field>

          {operator && (
            <div className="flex items-center justify-between gap-5 rounded-2xl bg-muted p-4 sm:px-5">
              <div>
                <Label htmlFor="active">Active</Label>
                <p id="active-note" className="mt-1 text-sm leading-5 text-muted-foreground">
                  {form.isActive
                    ? 'Can log in and get new pickups.'
                    : 'Cannot log in or get new pickups.'}
                </p>
              </div>
              <Switch
                id="active"
                checked={form.isActive}
                onCheckedChange={(isActive) => updateForm({ isActive })}
                aria-describedby="active-note"
              />
            </div>
          )}

          <Button type="submit" size="lg" disabled={isSaving}>
            {isSaving && <Spinner />}
            {operator ? 'Save changes' : 'Add operator'}
          </Button>
        </form>
        {children}
      </div>
    </div>
  );
}
