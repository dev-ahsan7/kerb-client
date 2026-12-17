import { Logo } from '@/components/layout/logo';

type AuthShellProps = {
  title: string;
  text: string;
  art: React.ReactNode;
  children: React.ReactNode;
};

// Form on the left, picture on the right (only on large screens)
export function AuthShell({ title, text, art, children }: AuthShellProps) {
  return (
    <div className="grid min-h-dvh gap-3 p-3 lg:grid-cols-2">
      <div className="flex flex-col px-1 pt-3 sm:px-5 sm:pt-5">
        <div className="flex">
          <Logo />
        </div>
        <div className="m-auto w-full max-w-md py-10">
          <h1 className="text-4xl leading-[1.05] sm:text-5xl">{title}</h1>
          <p className="mt-3 text-lg leading-8 text-muted-foreground">{text}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
      <div className="sticky top-3 hidden h-[calc(100dvh-1.5rem)] min-h-140 overflow-hidden rounded-[2rem] lg:block">
        {art}
      </div>
    </div>
  );
}
