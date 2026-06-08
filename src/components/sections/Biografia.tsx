import { Reveal } from "@/components/site/Reveal";
import { SectionTitle } from "@/components/site/SectionTitle";


export function Biografia() {
  return (
    <section id="biografia" className="py-28 md:py-36 border-t border-border">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:grid-cols-12 md:px-10">
        <Reveal className="md:col-span-4">
          <div className="aspect-[3/4] w-full overflow-hidden rounded-lg">
            <img
            src="/solo.png"
            alt="Foto biografía"
            className="h-full w-full object-cover"
            loading="lazy"
            />
        </div>
        </Reveal>
        <div className="md:col-span-8 md:pl-8">
          <Reveal>
            <SectionTitle eyebrow="Biografía" title="Una voz en cada nota, una orden en cada compás." />
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-10 grid grid-cols-1 gap-6 text-muted-foreground leading-relaxed md:grid-cols-2">
              <p>
                Inició sus estudios de saxofón desde muy joven, impulsado por la influencia de su abuelo, 
                quien despertó en él una profunda pasión por la música. Con el tiempo, esa vocación se transformó en una decisión de 
                vida que lo llevó a desarrollar una extensa trayectoria tanto musical como profesional.                 Durante sus primeros años de carrera militar participó activamente en la banda local Kimbaya, 
                agrupación con la que realizó numerosos conciertos y presentaciones en la región, consolidando su experiencia como 
                intérprete y acercando la música a distintos públicos.
              </p>
              <p>
                Más adelante, su crecimiento dentro de la Fuerza Aérea Argentina lo llevó a asumir responsabilidades de conducción y liderazgo de personal, sin abandonar nunca su compromiso con la actividad musical. Como director de las bandas militares de la IV Brigada Aérea en Mendoza y de la VI Brigada Aérea en Tandil, impulsó una visión artística que trascendió el ámbito protocolar, promoviendo conciertos, encuentros culturales y propuestas musicales que acercaron estas formaciones a la comunidad.
              </p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
              {[
                ["33", "Años en escena"],
                ["150+", "Presentaciones"],
                ["100+", "Grabaciones"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-display text-3xl text-primary">{n}</dt>
                  <dd className="mt-1 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                    {l}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
