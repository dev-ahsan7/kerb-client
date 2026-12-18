'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { AuthShell } from '@/components/auth/auth-shell';
import { BagTag } from '@/components/auth/bag-tag';
import { FormError } from '@/components/auth/form-error';
import { GoogleButton } from '@/components/auth/google-button';
import { OrLine } from '@/components/auth/or-line';
import { PasswordInput } from '@/components/auth/password-input';
import { Field } from '@/components/shared/field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { authClient } from '@/lib/auth-client';
import { withRedirect } from '@/lib/redirect';
import { isEmail, isPhone } from '@/lib/validate';

const linkStyle =
  'font-medium text-foreground underline underline-offset-4 hover:text-primary';

const emptyForm = { name: '', email: '', phone: '', password: '' };

export function RegisterForm({ redirectTo }: { redirectTo?: string }) {
  const router = useRouter();
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState(emptyForm);
  const [formError, setFormError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Next.js keeps this page in the background, so empty the form when the user leaves
  useEffect(() => {
    return () => {
      setValues(emptyForm);
      setErrors(emptyForm);
      setFormError('');
      setIsLoading(false);
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = values.name.trim();
    const email = values.email.trim();
    const phone = values.phone.trim();
    const { password } = values;

    const newErrors = {
      name: name ? '' : 'Please enter your full name.',
      email: isEmail(email) ? '' : 'Please enter a valid email address.',
      phone: isPhone(phone) ? '' : 'Please enter a valid phone number.',
      password: password.length >= 8 ? '' : 'Please use at least 8 characters.',
    };
    setErrors(newErrors);
    setFormError('');

    const firstError = Object.entries(newErrors).find(([, message]) => message);
    if (firstError) {
      e.currentTarget.querySelector<HTMLInputElement>(`#${firstError[0]}`)?.focus();
      return;
    }

    setIsLoading(true);
    const { error } = await authClient.signUp.email({ name, email, phone, password });
    if (error) {
      setFormError(error.message || 'We could not create your account. Please try again.');
      setIsLoading(false);
      return;
    }

    toast.success('Your account is ready. Welcome to Kerb!');
    router.push(redirectTo ?? '/dashboard');
    router.refresh();
  };

  return (
    <AuthShell
      title="Create your account"
      text="It takes a minute. Then you can book your first pickup."
      art={<BagTag name={values.name.trim()} phone={values.phone.trim()} />}
    >
      <GoogleButton redirectTo={redirectTo} />
      <OrLine />

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FormError message={formError} />
        <Field id="name" label="Full name" error={errors.name}>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            maxLength={60}
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby="name-note"
          />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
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
            autoComplete="tel"
            placeholder="01700 000000"
            value={values.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby="phone-note"
          />
        </Field>
        <Field
          id="password"
          label="Password"
          error={errors.password}
          hint="At least 8 characters."
        >
          <PasswordInput
            id="password"
            name="password"
            autoComplete="new-password"
            value={values.password}
            onChange={handleChange}
            aria-invalid={Boolean(errors.password)}
            aria-describedby="password-note"
          />
        </Field>
        <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
          {isLoading && <Spinner />}
          {isLoading ? 'Creating account...' : 'Create account'}
        </Button>
      </form>

      {/* A new tab, because the form is emptied when the user leaves this page */}
      <p className="mt-5 text-sm leading-6 text-muted-foreground">
        With a new account you agree to our{' '}
        <Link href="/terms" target="_blank" className={linkStyle}>
          Terms and Conditions
        </Link>{' '}
        and our{' '}
        <Link href="/privacy-policy" target="_blank" className={linkStyle}>
          Privacy Policy
        </Link>
        .
      </p>

      <p className="mt-8 text-muted-foreground">
        Already have an account?{' '}
        <Link
          href={withRedirect('/login', redirectTo)}
          className={linkStyle}
        >
          Login
        </Link>
      </p>
    </AuthShell>
  );
}
