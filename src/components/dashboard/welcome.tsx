import { Suspense } from 'react';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';

async function Greeting() {
  const session = await auth.api.getSession({ headers: await headers() });
  return <>Hello, {session?.user.name.split(' ')[0]}</>;
}

export function Welcome({ text }: { text: string }) {
  return (
    <section className="mx-auto min-h-[60vh] max-w-7xl px-4 pt-16 pb-24 sm:px-6 lg:pt-24">
      <h1 className="text-5xl leading-[1.02] sm:text-6xl">
        <Suspense fallback="Hello">
          <Greeting />
        </Suspense>
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">{text}</p>
    </section>
  );
}
