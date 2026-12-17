'use client';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { FormError } from '@/components/auth/form-error';
import { PasswordInput } from '@/components/auth/password-input';
import { Field } from '@/components/shared/field';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { authClient } from '@/lib/auth-client';

const emptyForm = { currentPassword: '', newPassword: '' };

export function PasswordForm() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState(emptyForm);
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Next.js keeps this page in the background, so empty the form when the user leaves
  useEffect(() => {
    return () => {
      setValues(emptyForm);
      setErrors(emptyForm);
      setFormError('');
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const { currentPassword, newPassword } = values;

    const newErrors = { currentPassword: '', newPassword: '' };
    if (!currentPassword) newErrors.currentPassword = 'Please enter your current password.';
    if (newPassword.length < 8) newErrors.newPassword = 'Please use at least 8 characters.';
    else if (newPassword === currentPassword) {
      newErrors.newPassword = 'Please choose a different password.';
    }
    setErrors(newErrors);
    setFormError('');
    if (newErrors.currentPassword || newErrors.newPassword) {
      const field = newErrors.currentPassword ? '#currentPassword' : '#newPassword';
      form.querySelector<HTMLInputElement>(field)?.focus();
      return;
    }

    setIsSaving(true);
    // Logs out every other phone and computer
    const { error } = await authClient
      .changePassword({ currentPassword, newPassword, revokeOtherSessions: true })
      .catch(() => ({ error: { code: '', message: '' } }));
    setIsSaving(false);

    if (error?.code === 'INVALID_PASSWORD') {
      setErrors({ ...emptyForm, currentPassword: 'This is not your current password.' });
      form.querySelector<HTMLInputElement>('#currentPassword')?.focus();
      return;
    }
    if (error) {
      setFormError(error.message || 'We could not change your password. Please try again.');
      return;
    }
    setValues(emptyForm);
    toast.success('Your new password is saved.');
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
      <FormError message={formError} />
      <div className="grid gap-5 xl:grid-cols-2">
        <Field id="currentPassword" label="Current password" error={errors.currentPassword}>
          <PasswordInput
            id="currentPassword"
            name="currentPassword"
            autoComplete="current-password"
            value={values.currentPassword}
            onChange={handleChange}
            aria-invalid={Boolean(errors.currentPassword)}
            aria-describedby="currentPassword-note"
          />
        </Field>
        <Field
          id="newPassword"
          label="New password"
          error={errors.newPassword}
          hint="At least 8 characters."
        >
          <PasswordInput
            id="newPassword"
            name="newPassword"
            autoComplete="new-password"
            value={values.newPassword}
            onChange={handleChange}
            aria-invalid={Boolean(errors.newPassword)}
            aria-describedby="newPassword-note"
          />
        </Field>
      </div>
      <Button type="submit" size="lg" variant="outline" disabled={isSaving}>
        {isSaving && <Spinner />}
        {isSaving ? 'Saving...' : 'Change password'}
      </Button>
    </form>
  );
}
