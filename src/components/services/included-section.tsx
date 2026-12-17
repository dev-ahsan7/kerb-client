import { DoorArt, ReportArt, ScaleArt, SortArt } from '@/components/services/service-art';
import { FadeIn } from '@/components/shared/fade-in';
import { SectionHeading } from '@/components/shared/section-heading';

const included = [
  {
    title: 'We come to your door',
    text: 'Pick a day and a three-hour slot. You see the name of your operator before we arrive.',
    art: <DoorArt />,
    artStyle: 'h-44 sm:aspect-[5/2] sm:h-auto lg:aspect-auto lg:h-68',
    style: 'bg-forest text-white sm:col-span-2 lg:col-span-7',
    textStyle: 'text-white/80',
  },
  {
    title: 'Weighed in front of you',
    text: 'The operator weighs each type on its own, and your fee comes from that number.',
    art: <ScaleArt />,
    artStyle: 'h-48 px-6 pt-8 sm:h-56 lg:h-68',
    style: 'bg-signal text-forest lg:col-span-5',
    textStyle: 'text-forest/80',
  },
  {
    title: 'Sorted by type',
    text: 'At the center we keep what can be recycled apart from what cannot.',
    art: <SortArt />,
    artStyle: 'h-48 px-6 pt-8 sm:h-56 lg:h-68',
    style: 'bg-card lg:col-span-5',
    textStyle: 'text-muted-foreground',
  },
  {
    title: 'A report for every pickup',
    text: 'See how many kilos we recycled and how many we could not. It stays in your dashboard.',
    art: <ReportArt />,
    artStyle: 'h-44 sm:aspect-[5/2] sm:h-auto lg:aspect-auto lg:h-68',
    style: 'bg-primary text-white sm:col-span-2 lg:col-span-7',
    textStyle: 'text-white/80',
  },
];

export function IncludedSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6">
      <FadeIn>
        <SectionHeading
          title="Included in every pickup"
          text="Whatever you book, you get all of this for the same price per kilo."
        />
      </FadeIn>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {included.map((item, index) => (
          <li key={item.title} className={`overflow-hidden rounded-[2rem] ${item.style}`}>
            <FadeIn delay={(index % 2) * 0.08} className="flex h-full flex-col">
              <div className={item.artStyle}>{item.art}</div>
              <div className="flex-1 p-6 sm:p-8">
                <h3 className="text-2xl sm:text-[1.75rem]">{item.title}</h3>
                <p className={`mt-3 max-w-md leading-7 ${item.textStyle}`}>{item.text}</p>
              </div>
            </FadeIn>
          </li>
        ))}
      </ul>
    </section>
  );
}
