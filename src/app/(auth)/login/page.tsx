import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LoginForm } from '@/components/auth/login-form';
import { getRedirect } from '@/lib/redirect';

export const metadata: Metadata = {
  title: 'Login',
  description: 'Log in to Kerb to book a pickup and follow your requests.',
};

type SearchParams = PageProps<'/login'>['searchParams'];

// Google adds ?error= to the link when something goes wrong
const getGoogleError = (error: unknown) => {
  if (!error) return '';
  if (error === 'account_not_linked') {
    return 'This email already has a password. Please log in with it below.';
  }
  return 'Google login did not work. Please try again or use your email.';
};

async function Login({ searchParams }: { searchParams: SearchParams }) {
  const { redirect, error } = await searchParams;
  return <LoginForm redirectTo={getRedirect(redirect)} googleError={getGoogleError(error)} />;
}

export default function LoginPage({ searchParams }: PageProps<'/login'>) {
  // The same form shows until the link is read. It can not be used yet,
  // because it does not know the page the user wanted
  return (
    <Suspense
      fallback={
        <div inert className="contents">
          <LoginForm />
        </div>
      }
    >
      <Login searchParams={searchParams} />
    </Suspense>
  );
}
