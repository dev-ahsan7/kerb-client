import type { Metadata } from 'next';
import { Suspense } from 'react';
import { headers } from 'next/headers';
import { ErrorPanel } from '@/components/errors/error-panel';
import { auth } from '@/lib/auth';
import { getRole, roleHome } from '@/lib/roles';

export const metadata: Metadata = {
  title: 'Access denied',
  robots: { index: false },
};

type SearchParams = PageProps<'/access-denied'>['searchParams'];

const home = { label: 'Go to the home page', href: '/' };

const roleNames = { customer: 'a customer', operator: 'an operator', admin: 'the admin' };

async function AccessDenied({ searchParams }: { searchParams: SearchParams }) {
  const [{ only }, session] = await Promise.all([
    searchParams,
    auth.api.getSession({ headers: await headers() }),
  ]);
  const user = session?.user;

  if (user?.isActive === false) {
    return (
      <ErrorPanel
        code={403}
        title="Your account is deactivated"
        text="You can not use your dashboard right now. Please contact the admin if you think this is a mistake."
        link={home}
      />
    );
  }

  // The proxy adds ?only=admin when it stops somebody
  let text = 'Your account can not open this page.';
  if (user && (only === 'customer' || only === 'operator' || only === 'admin')) {
    text = `It is only for ${only === 'admin' ? 'the admin' : `${only}s`}, and you are logged in as ${roleNames[getRole(user.role)]}.`;
  }

  return (
    <ErrorPanel
      code={403}
      title="This gate is closed for you"
      text={text}
      link={user ? { label: 'Go to my dashboard', href: roleHome[getRole(user.role)] } : home}
    />
  );
}

export default function AccessDeniedPage({ searchParams }: PageProps<'/access-denied'>) {
  return (
    <div className="px-3 pb-3">
      <Suspense fallback={<div className="h-176 animate-pulse rounded-[2rem] bg-muted" />}>
        <AccessDenied searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
