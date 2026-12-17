'use client';
import { useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { FormError } from '@/components/auth/form-error';
import { ProfilePhoto } from '@/components/profile/profile-photo';
import { ProfileTag } from '@/components/profile/profile-tag';
import { Field } from '@/components/shared/field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { authClient } from '@/lib/auth-client';
import { isName, isPhone } from '@/lib/validate';

type ProfileFormProps = {
  user: { name: string; email: string; phone: string; image?: string | null };
  since: string;
  children: React.ReactNode;
};

const noErrors = { name: '', phone: '' };

export function ProfileForm({ user, since, children }: ProfileFormProps) {
  const router = useRouter();
  // Only what the user changed, everything else comes from the saved profile
  const [changes, setChanges] = useState<{ name?: string; phone?: string }>({});
  const [errors, setErrors] = useState(noErrors);
  const [formError, setFormError] = useState('');
  const [isSaving, startSaving] = useTransition();

  const name = changes.name ?? user.name;
  const phone = changes.phone ?? user.phone;
  const isChanged = name.trim() !== user.name || phone.trim() !== user.phone;

  const handleReset = () => {
    setChanges({});
    setErrors(noErrors);
    setFormError('');
  };

  // Next.js keeps this page in the background, so forget the changes when the user leaves
  useEffect(() => handleReset, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setChanges({ ...changes, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors = {
      name: isName(name) ? '' : 'Please enter your full name.',
      phone: isPhone(phone.trim()) ? '' : 'Please enter a valid phone number.',
    };
    setErrors(newErrors);
    setFormError('');
    if (newErrors.name || newErrors.phone) {
      const field = newErrors.name ? '#name' : '#phone';
      e.currentTarget.querySelector<HTMLInputElement>(field)?.focus();
      return;
    }

    startSaving(async () => {
      const { error } = await authClient
        .updateUser({ name: name.trim(), phone: phone.trim() })
        .catch(() => ({ error: { message: '' } }));
      if (error) {
        setFormError(error.message || 'We could not save your profile. Please try again.');
        return;
      }
      toast.success('Your profile is saved.');
      router.refresh();
    });
  };

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[20rem_1fr] xl:grid-cols-[26rem_1fr]">
      <ProfileTag name={name.trim()} phone={phone.trim()} image={user.image} since={since}>
        <ProfilePhoto hasPhoto={Boolean(user.image)} />
      </ProfileTag>

      <div className="space-y-4">
        <section className="rounded-[2rem] bg-card p-5 sm:p-8">
          <h2 className="text-2xl">Your details</h2>
          <p className="mt-2 text-muted-foreground">
            The operator uses your name and phone number to find you on pickup day.
          </p>
          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            <FormError message={formError} />
            <div className="grid gap-5 xl:grid-cols-2">
              <Field id="name" label="Full name" error={errors.name}>
                <Input
                  id="name"
                  name="name"
                  autoComplete="name"
                  maxLength={60}
                  value={name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby="name-note"
                />
              </Field>
              <Field id="phone" label="Phone number" error={errors.phone}>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="01700 000000"
                  value={phone}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby="phone-note"
                />
              </Field>
            </div>
            <Field id="email" label="Email" hint="You log in with this email. It cannot be changed.">
              <Input
                id="email"
                type="email"
                value={user.email}
                readOnly
                aria-describedby="email-note"
                className="bg-muted text-muted-foreground"
              />
            </Field>
            <div className="flex flex-wrap gap-2 pt-1">
              <Button type="submit" size="lg" disabled={!isChanged || isSaving}>
                {isSaving && <Spinner />}
                {isSaving ? 'Saving...' : 'Save changes'}
              </Button>
              {isChanged && !isSaving && (
                <Button type="button" size="lg" variant="outline" onClick={handleReset}>
                  Undo
                </Button>
              )}
            </div>
          </form>
        </section>
        {children}
      </div>
    </div>
  );
}
