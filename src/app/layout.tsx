import type { Metadata } from 'next';
import { Host_Grotesk } from 'next/font/google';
import './globals.css';

const hostGrotesk = Host_Grotesk({
  variable: '--font-host-grotesk',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Kerb',
  description: 'Book a waste pickup and see what gets recycled.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${hostGrotesk.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
