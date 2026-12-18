'use client';
import { useEffect, useRef, useState } from 'react';

type ContentsListProps = { sections: { id: string; title: string }[] };

// Beside the text on a big screen, a row to swipe on a small one
export function ContentsList({ sections }: ContentsListProps) {
  const [current, setCurrent] = useState(sections[0].id);
  const listRef = useRef<HTMLUListElement>(null);

  // The current section is the last one that reached the upper part of the screen
  useEffect(() => {
    const handleScroll = () => {
      const isAtEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const reached = sections.filter(
        ({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? 0) < 200,
      );
      setCurrent((isAtEnd ? sections.at(-1) : reached.at(-1))?.id ?? sections[0].id);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  // Keeps the current one in view when the list is a row
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current]');
    if (list && link) list.scrollTo({ left: link.offsetLeft - 24, behavior: 'smooth' });
  }, [current]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-18 z-20 -mx-4 mb-6 bg-background/90 backdrop-blur-md sm:-mx-6 lg:top-28 lg:mx-0 lg:mb-0 lg:self-start lg:bg-transparent lg:backdrop-blur-none"
    >
      <ul
        ref={listRef}
        className="relative flex gap-1 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] sm:px-6 lg:flex-col lg:p-0"
      >
        {sections.map((section) => (
          <li key={section.id} className="shrink-0">
            <a
              href={`#${section.id}`}
              aria-current={current === section.id ? 'true' : undefined}
              className="block rounded-full px-4 py-2.5 leading-5 text-muted-foreground transition-colors duration-300 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset aria-[current]:bg-secondary aria-[current]:font-medium aria-[current]:text-foreground"
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
