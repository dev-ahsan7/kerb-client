import type { Metadata } from 'next';
import { Host_Grotesk } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';
import './globals.css';

const host = Host_Grotesk({
  subsets: ['latin'],
  variable: '--font-host',
});

export const metadata: Metadata = {
  title: {
    default: 'Kerb | Waste collection and recycling',
    template: '%s | Kerb',
  },
  description:
    'Book a waste pickup for your home or business, pay only for what we weigh, and see how much of it was recycled.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${host.variable} h-full antialiased`} data-scroll-behavior="smooth">
      <body className="flex min-h-full flex-col font-sans">
        {children}
        <Toaster position="top-center" offset={84} mobileOffset={84} />
      </body>
    </html>
  );
}
