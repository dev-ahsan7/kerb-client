import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ErrorPanel } from '@/components/errors/error-panel';
import { getRedirect, withRedirect } from '@/lib/redirect';

export const metadata: Metadata = {
  title: 'Please log in again',
  robots: { index: false },
};

type SearchParams = PageProps<'/unauthorized'>['searchParams'];

function Message({ redirectTo }: { redirectTo?: string }) {
  return (
    <ErrorPanel
      code={401}
      title="Please log in again"
      text="Your login has ended. Log in and we bring you right back to this page."
      link={{ label: 'Log in', href: withRedirect('/login', redirectTo) }}
      secondLink={{ label: 'Go to the home page', href: '/' }}
    />
  );
}

async function Unauthorized({ searchParams }: { searchParams: SearchParams }) {
  const { redirect } = await searchParams;
  return <Message redirectTo={getRedirect(redirect)} />;
}

export default function UnauthorizedPage({ searchParams }: PageProps<'/unauthorized'>) {
  // The same message shows until the link is read
  return (
    <div className="px-3 pb-3">
      <Suspense fallback={<Message />}>
        <Unauthorized searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
