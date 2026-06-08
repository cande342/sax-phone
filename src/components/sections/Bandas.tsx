import { Reveal } from "@/components/site/Reveal";
import { SectionTitle } from "@/components/site/SectionTitle";

const bandas = [
  {
    base: "IV Brigada Aérea - Mendoza",
    rango: "Encargado de Banda · 2025 — actualidad",
    desc: "Organización y dirección de la banda militar en eventos oficiales, conciertos y actividades culturales.",
    escudo: "/4ta.png",
  },
  {
    base: "VI Brigada Aérea - Tandil",
    rango: "Director de Banda · 2022 — 2024",
    desc: "Conducción en presentaciones oficiales y organización de conciertos de gala.",
    escudo: "/6ta.png",
  },
    {
    base: "IV Brigada Aérea - Mendoza",
    rango: "Saxofonista · 1993 — 2022",
    desc: "Miembro activo de la banda militar.",
    escudo: "/4ta.png",
  },
];

export function Bandas() {
  return (
    <section id="bandas" className="py-28 md:py-36 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <SectionTitle
            eyebrow="Bandas dirigidas"
            title="Bandas militares de bases aéreas."
            description="Una trayectoria de dirección al frente de formaciones de la Fuerza Aérea en distintas locaciones."
          />
        </Reveal>
        <ul className="mt-16 divide-y divide-border border-t border-b border-border">
          {bandas.map((b, i) => (
            <Reveal key={b.base} delay={i * 80} as="li">
              <div className="grid grid-cols-1 items-center gap-6 py-8 md:grid-cols-12 md:py-10 group">
                <div className="md:col-span-2">
                  <img
                    src={b.escudo}
                    alt={b.base}
                    className="aspect-square max-w-[120px] w-full object-contain"
                    />
                </div>
                <div className="md:col-span-7">
                  <h3 className="text-2xl md:text-3xl group-hover:text-primary transition-colors">
                    {b.base}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-xl">
                    {b.desc}
                  </p>
                </div>
                <div className="md:col-span-3 md:text-right">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-primary">
                    {b.rango}
                  </p>
                  <p className="mt-2 font-display text-2xl text-muted-foreground">
                    0{i + 1}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
