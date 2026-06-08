import { Reveal } from "@/components/site/Reveal";
import { SectionTitle } from "@/components/site/SectionTitle";

const items = [
  { label: "En concierto", ratio: "aspect-[4/5]", src: "/banda1.jpg" },
  { label: "Ensayo", ratio: "aspect-square", src: "/1.jpeg" },
  { label: "Retrato estudio", ratio: "aspect-[3/4]", src: "/banda2.jpg" },
  { label: "Acto oficial", ratio: "aspect-square", src: "/2.jpeg" },
  { label: "Banda completa", ratio: "aspect-[4/3]", src: "/perfil.png" },
  { label: "Detalle saxofón", ratio: "aspect-[3/4]", src: "/banda8.jpeg" },
  { label: "Backstage", ratio: "aspect-square", src: "/banda7.jpeg" },
  { label: "Solista", ratio: "aspect-[4/5]", src: "/banda3.jpeg" },
];

export function Galeria() {
  return (
    <section id="galeria" className="py-28 md:py-36 border-t border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <SectionTitle
            eyebrow="Galería"
            title="Instantes que quedan."
            description="Una selección visual de conciertos, ensayos y momentos junto a la banda."
          />
        </Reveal>
        <div className="mt-16 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {items.map((it, i) => (
            <Reveal key={i} delay={(i % 3) * 100} className="mb-6 break-inside-avoid">
                <div className={`w-full ${it.ratio} overflow-hidden rounded-lg`}>
                <img
                    src={it.src}
                    alt={it.label}
                    className="h-full w-full object-cover"
                    loading="lazy"
                />
                </div>
            </Reveal>
            ))}
        </div>
      </div>
    </section>
  );
}
