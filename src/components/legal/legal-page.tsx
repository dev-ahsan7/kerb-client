import Link from 'next/link';
import { Check } from 'lucide-react';
import { ContentsList } from '@/components/legal/contents-list';
import { FadeIn } from '@/components/shared/fade-in';
import { PageIntro } from '@/components/shared/page-intro';

export type LegalSection = { id: string; title: string; text: string[]; list?: string[] };

type LegalPageProps = {
  title: string;
  text: string;
  updated: string;
  short: string[];
  sections: LegalSection[];
  otherPage: { label: string; href: string };
};

const linkStyle =
  'rounded-sm font-medium text-foreground underline underline-offset-4 hover:text-primary';

// Terms and Conditions and the Privacy Policy look the same, only the text is different
export function LegalPage({ title, text, updated, short, sections, otherPage }: LegalPageProps) {
  return (
    <>
      <PageIntro title={title} text={text} />

      <div className="mx-auto max-w-7xl gap-14 px-4 pb-24 sm:px-6 lg:grid lg:grid-cols-[16rem_1fr] lg:pb-32">
        <ContentsList sections={sections.map(({ id, title }) => ({ id, title }))} />

        <div className="min-w-0">
          <FadeIn className="rounded-[2rem] bg-signal p-6 text-forest sm:p-10">
            <h2 className="text-3xl">In short</h2>
            <ul className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2">
              {short.map((point) => (
                <li key={point} className="flex gap-3 leading-7">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-forest text-signal">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </FadeIn>

          <div className="mt-6 divide-y lg:mt-8">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-34 py-8 sm:py-10 lg:scroll-mt-20"
              >
                <h2 className="text-2xl sm:text-3xl">{section.title}</h2>
                <div className="mt-4 max-w-2xl space-y-4 text-lg leading-8 text-muted-foreground">
                  {section.text.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.list && (
                    <ul className="space-y-2">
                      {section.list.map((item) => (
                        <li key={item} className="flex gap-3.5">
                          <span
                            className="mt-3.25 size-1.5 shrink-0 rounded-full bg-primary"
                            aria-hidden
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>

          <div className="rounded-3xl bg-muted p-6 leading-7 text-muted-foreground sm:p-8">
            <p>
              A question about this page? Write to{' '}
              <a href="mailto:hello@kerb.example" className={linkStyle}>
                hello@kerb.example
              </a>
              . You can also read our{' '}
              <Link href={otherPage.href} className={linkStyle}>
                {otherPage.label}
              </Link>
              .
            </p>
            <p className="mt-2">Last updated on {updated}.</p>
          </div>
        </div>
      </div>
    </>
  );
}
