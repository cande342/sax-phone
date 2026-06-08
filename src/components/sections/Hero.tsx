import { useEffect, useState } from "react";
import { Placeholder } from "@/components/site/Placeholder";

export function Hero() {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY * 0.15);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen overflow-hidden pt-32 pb-16 md:pt-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, var(--primary), transparent 50%), radial-gradient(circle at 80% 70%, var(--primary), transparent 60%)",
        }}
      />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-7 flex flex-col justify-center">
          <div className="flex items-center gap-3">
            <span className="h-px w-12 bg-primary" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-primary">
              Saxofonista · Director
            </span>
          </div>
          <h1
            className="mt-6 text-6xl leading-[0.95] md:text-8xl"
            style={{ transform: `translateY(${-offset}px)` }}
          >
            Ignacio <br />
            <span className="italic text-primary/90">Echazú</span>
          </h1>
          <p className="mt-8 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
            Una vida dedicada al saxofón y a la dirección de bandas militares.
            Música, disciplina y emoción al servicio de cada interpretación.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#proyectos"
              className="group inline-flex items-center gap-3 border border-primary/60 px-6 py-3 text-xs uppercase tracking-[0.28em] text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Explorar trayectoria
              <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#contacto"
              className="text-xs uppercase tracking-[0.28em] text-muted-foreground hover:text-foreground transition-colors"
            >
              Contacto
            </a>
          </div>
        </div>
        <div className="md:col-span-5 flex items-center">
          <div className="w-full max-w-sm md:ml-auto">
            <div className="aspect-[3/4] w-full overflow-hidden rounded-lg">
                <img
                    src="/perfil.png"
                    alt="Retrato principal"
                    className="h-full w-full object-cover"
                    loading="lazy"
                />
                </div>
            <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              <span>01 / Portfolio</span>
              <span></span>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground animate-pulse">
        <span>Desplaza</span>
        <span className="h-8 w-px bg-primary/50" />
      </div>
    </section>
  );
}
