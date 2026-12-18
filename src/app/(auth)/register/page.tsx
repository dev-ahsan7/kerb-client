import type { Metadata } from 'next';
import { Suspense } from 'react';
import { RegisterForm } from '@/components/auth/register-form';
import { getRedirect } from '@/lib/redirect';

export const metadata: Metadata = {
  title: 'Register',
  description: 'Create a Kerb account and book your first waste pickup.',
};

type SearchParams = PageProps<'/register'>['searchParams'];

async function Register({ searchParams }: { searchParams: SearchParams }) {
  const { redirect } = await searchParams;
  return <RegisterForm redirectTo={getRedirect(redirect)} />;
}

export default function RegisterPage({ searchParams }: PageProps<'/register'>) {
  // The same form shows until the link is read. It can not be used yet,
  // because it does not know the page the user wanted
  return (
    <Suspense
      fallback={
        <div inert className="contents">
          <RegisterForm />
        </div>
      }
    >
      <Register searchParams={searchParams} />
    </Suspense>
  );
}
