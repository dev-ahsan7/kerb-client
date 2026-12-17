type PageHeaderProps = { title: string; text?: string; children?: React.ReactNode };

export function PageHeader({ title, text, children }: PageHeaderProps) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
      <div>
        <h1 className="text-4xl sm:text-5xl">{title}</h1>
        {text && <p className="mt-3 text-muted-foreground">{text}</p>}
      </div>
      {children}
    </div>
  );
}
