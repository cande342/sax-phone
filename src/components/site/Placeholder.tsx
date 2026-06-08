interface PlaceholderProps {
  label: string;
  ratio?: string;
  className?: string;
}

export function Placeholder({ label, ratio = "aspect-[3/4]", className = "" }: PlaceholderProps) {
  return (
    <div
      className={`${ratio} ${className} relative w-full overflow-hidden border border-border-strong/60 bg-surface group`}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, transparent 0 14px, color-mix(in oklab, var(--primary) 6%, transparent) 14px 15px)",
        }}
      />
      <div className="absolute inset-0 flex items-end justify-between p-4">
        <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {label}
        </span>
        <span className="text-[10px] uppercase tracking-[0.25em] text-primary/70">
          imagen
        </span>
      </div>
      <div className="absolute left-4 top-4 h-px w-8 bg-primary/60" />
    </div>
  );
}
