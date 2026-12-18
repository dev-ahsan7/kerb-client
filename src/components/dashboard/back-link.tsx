import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

type BackLinkProps = { href: string; children: React.ReactNode };

export function BackLink({ href, children }: BackLinkProps) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 rounded-sm text-[0.95rem] text-muted-foreground transition-colors duration-300 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <ArrowLeft
        className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
        aria-hidden
      />
      {children}
    </Link>
  );
}
