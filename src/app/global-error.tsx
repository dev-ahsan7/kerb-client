'use client';
import { Host_Grotesk } from 'next/font/google';
import { ErrorPanel } from '@/components/errors/error-panel';
import './globals.css';

const host = Host_Grotesk({
  subsets: ['latin'],
  variable: '--font-host',
});

// Only shows when the main layout itself fails, so it needs its own html and body
export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en" className={`${host.variable} antialiased`}>
      <body className="font-sans">
        <title>Something went wrong | Kerb</title>
        <main className="flex min-h-dvh flex-col p-3">
          <ErrorPanel
            code={500}
            title="We broke down on the way"
            text="Something went wrong on our side, not yours. Please try again in a moment."
            link={{ label: 'Go to the home page', href: '/' }}
            onRetry={() => retry()}
          />
        </main>
      </body>
    </html>
  );
}
