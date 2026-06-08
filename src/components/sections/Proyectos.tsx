import { Reveal } from "@/components/site/Reveal";
import { SectionTitle } from "@/components/site/SectionTitle";

const projects = [
    {
    n: "01",
    title: "Presentaciones como solista",
    desc: "Participación en eventos, ceremonias, casamientos, conmemoraciones y festividades especiales.",
     img: "/paa.jpeg",
    },
    {
    n: "02",
    title: "Producción y dirección de espectáculos",
    desc: "Diseño y coordinación de shows integrales que combinan música en vivo, formaciones de desfile, danza y canto.",
    img: "/director.jpeg",
    },
    {
    n: "03",
    title: "Colaboraciones artísticas",
    desc: "Participación en proyectos junto a orquestas, bandas militares y músicos invitados de distintos ámbitos.",
    img: "/concierto4.jpeg",
    },
];


export function Proyectos() {
  return (
    <section id="proyectos" className="py-28 md:py-36 border-t border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <SectionTitle
            eyebrow="Proyectos"
            title="Tres frentes, un mismo lenguaje."
            description="Cada proyecto explora una dimensión distinta de la música, desde la intimidad del solo hasta la potencia de la banda."
          />
        </Reveal>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.n} delay={i * 120} as="article" className="group">
                  <div className="aspect-square w-full overflow-hidden rounded-lg">
                    <img
                        src={p.img}
                        alt={p.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                    />
                    </div>
              <div className="mt-6 flex items-baseline gap-4">
                <span className="font-display text-primary">{p.n}</span>
                <h3 className="text-2xl">{p.title}</h3>
              </div>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {p.desc}
              </p>
              <a
                href="#contacto"
                className="mt-5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-primary opacity-70 group-hover:opacity-100 transition-opacity"
              >
                Saber más →
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
