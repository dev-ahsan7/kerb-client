import Link from 'next/link';
import { ErrorArt, type ErrorCode } from '@/components/errors/error-art';
import { Button } from '@/components/ui/button';

type ErrorLink = { label: string; href: string };

type ErrorPanelProps = {
  code: ErrorCode;
  title: string;
  text: string;
  link: ErrorLink;
  secondLink?: ErrorLink;
  // Adds a Try again button in front of the links
  onRetry?: () => void;
};

const outline = 'border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white';

// The same design for every error, on the website and in the dashboards
export function ErrorPanel({ code, title, text, link, secondLink, onRetry }: ErrorPanelProps) {
  return (
    <section className="flex min-h-[min(44rem,calc(100dvh-6rem))] flex-1 flex-col justify-between gap-10 overflow-hidden rounded-[2rem] bg-forest text-white">
      <div className="max-w-3xl px-6 pt-10 sm:px-12 sm:pt-16">
        <p className="text-signal">Error {code}</p>
        <h1 className="mt-4 text-4xl leading-[1.05] sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">{text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {onRetry && (
            <Button size="lg" variant="signal" onClick={onRetry}>
              Try again
            </Button>
          )}
          <Button
            size="lg"
            variant={onRetry ? 'outline' : 'signal'}
            className={onRetry ? outline : ''}
            render={<Link href={link.href} />}
            nativeButton={false}
          >
            {link.label}
          </Button>
          {secondLink && (
            <Button
              size="lg"
              variant="outline"
              className={outline}
              render={<Link href={secondLink.href} />}
              nativeButton={false}
            >
              {secondLink.label}
            </Button>
          )}
        </div>
      </div>
      <ErrorArt code={code} />
    </section>
  );
}
