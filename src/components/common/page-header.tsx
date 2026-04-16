interface PageHeaderProps {
  title: string;
  description?: string;
  extra?: React.ReactNode;
  eyebrow?: string;
}

export function PageHeader({
  title,
  description,
  extra,
  eyebrow = "Overview",
}: PageHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <p className="cal-eyebrow mb-2 text-[11px] font-semibold text-muted">{eyebrow}</p>
        <h1 className="cal-title text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-3 text-base leading-7 text-muted">{description}</p>
        ) : null}
      </div>
      {extra ? <div className="shrink-0">{extra}</div> : null}
    </div>
  );
}
