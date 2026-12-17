type SectionHeadingProps = {
  title: string;
  text?: string;
  children?: React.ReactNode;
};

export function SectionHeading({ title, text, children }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 className="max-w-2xl text-4xl leading-[1.05] sm:text-5xl">{title}</h2>
        {text && <p className="mt-4 max-w-xl text-lg leading-8 text-muted-foreground">{text}</p>}
      </div>
      {children}
    </div>
  );
}
