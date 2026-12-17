import { FadeIn } from '@/components/shared/fade-in';

// The heading at the top of every inner page
export function PageIntro({ title, text }: { title: string; text: string }) {
  return (
    <FadeIn className="mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 lg:pt-16 lg:pb-14">
      <h1 className="max-w-4xl text-5xl leading-none sm:text-6xl lg:text-7xl">{title}</h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">{text}</p>
    </FadeIn>
  );
}
