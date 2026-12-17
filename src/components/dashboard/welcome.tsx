import { Suspense } from 'react';
import { getMe } from '@/lib/api';

async function Greeting({ text }: { text: string }) {
  const user = await getMe().catch(() => null);

  return (
    <>
      <h1 className="text-5xl leading-[1.02] sm:text-6xl">
        Hello{user && `, ${user.name.split(' ')[0]}`}
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
        {user ? text : 'We could not load your account. Please try again in a moment.'}
      </p>
    </>
  );
}

export function Welcome({ text }: { text: string }) {
  return (
    <section className="mx-auto min-h-[60vh] max-w-7xl px-4 pt-16 pb-24 sm:px-6 lg:pt-24">
      <Suspense
        fallback={<div className="h-15 w-72 animate-pulse rounded-2xl bg-muted" aria-hidden />}
      >
        <Greeting text={text} />
      </Suspense>
    </section>
  );
}
