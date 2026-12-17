'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { AuthShell } from '@/components/auth/auth-shell';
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
import { getRole, roleHome } from '@/lib/roles';
import { isEmail } from '@/lib/validate';

const emptyForm = { email: '', password: '' };

type LoginFormProps = {
  redirectTo?: string;
  googleError?: string;
};

export function LoginForm({ redirectTo, googleError = '' }: LoginFormProps) {
  const router = useRouter();
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState(emptyForm);
  const [formError, setFormError] = useState(googleError);
  const [isLoading, setIsLoading] = useState(false);

  // Next.js keeps this page in the background, so empty the form when the user leaves
  useEffect(() => {
    return () => {
      setValues(emptyForm);
      setErrors(emptyForm);
      setFormError(googleError);
      setIsLoading(false);
    };
  }, [googleError]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = values.email.trim();
    const { password } = values;

    const newErrors = {
      email: isEmail(email) ? '' : 'Please enter a valid email address.',
      password: password ? '' : 'Please enter your password.',
    };
    setErrors(newErrors);
    setFormError('');
    if (newErrors.email || newErrors.password) {
      const id = newErrors.email ? '#email' : '#password';
      e.currentTarget.querySelector<HTMLInputElement>(id)?.focus();
      return;
    }

    setIsLoading(true);
    const { data, error } = await authClient.signIn.email({ email, password });
    if (error) {
      setFormError(error.message || 'We could not log you in. Please try again.');
      setIsLoading(false);
      return;
    }

    toast.success('Welcome back!');
    const { role } = data.user as { role?: string };
    router.push(redirectTo ?? roleHome[getRole(role)]);
    router.refresh();
  };

  return (
    <AuthShell
      title="Welcome back"
      text="Log in to follow your pickups."
      art={
        <Image
          src="/images/collector.jpg"
          alt=""
          fill
          preload
          sizes="(min-width: 1024px) 50vw, 1px"
          className="object-cover object-[50%_80%]"
        />
      }
    >
      <GoogleButton redirectTo={redirectTo} />
      <OrLine />

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FormError message={formError} />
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
        <Field id="password" label="Password" error={errors.password}>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="current-password"
            value={values.password}
            onChange={handleChange}
            aria-invalid={Boolean(errors.password)}
            aria-describedby="password-note"
          />
        </Field>
        <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
          {isLoading && <Spinner />}
          {isLoading ? 'Logging in...' : 'Login'}
        </Button>
      </form>

      <p className="mt-8 text-muted-foreground">
        New to Kerb?{' '}
        <Link
          href={withRedirect('/register', redirectTo)}
          className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
        >
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}
