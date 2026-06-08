export function Footer() {
  return (
    <footer className="border-t border-border mt-16">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-10">
        <div>
          <p className="font-display text-2xl">Ignacio Echazú</p>
          <p className="mt-1 text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Saxofonista · Director de Banda
          </p>
        </div>
        <div className="flex flex-col gap-2 text-xs uppercase tracking-[0.22em] text-muted-foreground md:items-end">
          <span>saxonacho40@gmail.com</span>
          <span>+261 754 7027</span>
          <span className="text-primary/70">© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
