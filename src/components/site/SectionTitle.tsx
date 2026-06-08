interface Props {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionTitle({ eyebrow, title, description }: Props) {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3">
        <span className="h-px w-10 bg-primary" />
        <span className="text-[10px] uppercase tracking-[0.3em] text-primary">{eyebrow}</span>
      </div>
      <h2 className="mt-5 text-4xl md:text-5xl leading-[1.05]">{title}</h2>
      {description && (
        <p className="mt-5 text-muted-foreground leading-relaxed">{description}</p>
      )}
    </div>
  );
}
