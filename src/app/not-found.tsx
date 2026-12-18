import type { Metadata } from 'next';
import { ErrorPanel } from '@/components/errors/error-panel';
import { Navbar } from '@/components/layout/navbar';
import { SiteFooter } from '@/components/layout/site-footer';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col px-3 pb-3">
        <ErrorPanel
          code={404}
          title="Nobody lives at this address"
          text="The page was moved or deleted, or there is a small mistake in the link."
          link={{ label: 'Go to the home page', href: '/' }}
          secondLink={{ label: 'See our services', href: '/services' }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
