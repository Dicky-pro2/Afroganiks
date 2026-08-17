type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  action?: React.ReactNode;
};

export function SectionHeader({ eyebrow, title, text, action }: SectionHeaderProps) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-forest-700">{eyebrow}</p> : null}
        <h2 className="font-serif text-3xl font-semibold leading-tight text-charcoal md:text-4xl">{title}</h2>
        {text ? <p className="mt-2 text-sm leading-6 text-charcoal/70 md:text-base">{text}</p> : null}
      </div>
      {action}
    </div>
  );
}
