import { Collection, Home, Office } from '@/components/home/street-art';
import { FadeIn } from '@/components/shared/fade-in';

// The view box shows one stop of the street
const people = [
  {
    title: 'You book it',
    text: 'Choose what you have, pick a time and follow every step until it is recycled.',
    art: <Home />,
    viewBox: '-4 68 240 152',
  },
  {
    title: 'Our office plans it',
    text: 'We check every request and choose the operator who will come to your door.',
    art: <Office />,
    viewBox: '253 68 240 152',
  },
  {
    title: 'The operator collects it',
    text: 'One person weighs it, takes it to the recycling center and writes your report.',
    art: <Collection />,
    viewBox: '480 68 240 152',
  },
];

export function PeopleSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:pb-32">
      <FadeIn>
        <div className="overflow-hidden rounded-[2rem] bg-forest text-white">
          <div className="p-6 pb-0 sm:p-10 sm:pb-0 lg:p-12 lg:pb-0">
            <h2 className="max-w-2xl text-4xl leading-[1.05] sm:text-5xl">
              Three people behind every pickup
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-white/80">
              We all work in the same system, so nothing gets lost between your door and the
              recycling center.
            </p>
          </div>

          <ul className="mt-12 grid pb-4 md:grid-cols-3 lg:pb-6">
            {people.map((person) => (
              <li key={person.title}>
                <div className="border-b-4 border-[#a9c9b4]">
                  <svg viewBox={person.viewBox} className="mx-auto block h-44 max-w-full lg:h-52" aria-hidden>
                    {person.art}
                  </svg>
                </div>
                <div className="px-6 pt-7 pb-10 sm:px-10 md:px-6 md:pb-6 lg:px-12">
                  <h3 className="text-2xl">{person.title}</h3>
                  <p className="mt-3 max-w-sm leading-7 text-white/80">{person.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>
    </section>
  );
}
