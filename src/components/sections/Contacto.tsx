import { Reveal } from "@/components/site/Reveal";
import { SectionTitle } from "@/components/site/SectionTitle";

export function Contacto() {
  return (
    <section id="contacto" className="py-28 md:py-36 border-t border-border">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
          
          <div className="md:col-span-5">
            <Reveal>
              <SectionTitle
                eyebrow="Contacto"
                title="Hablemos de música."
                description="Para conciertos o colaboraciones, déjame un mensaje."
              />
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-10 space-y-4 text-sm">
                <div className="flex items-baseline gap-4">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-primary w-20">Email</span>
                  <span>saxonacho40@gmail.com</span>
                </div>
                <div className="flex items-baseline gap-4">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-primary w-20">Tel</span>
                  <span>+54 9 261 754 7027</span>
                </div>
                <div className="flex items-baseline gap-4">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-primary w-20">Base</span>
                  <span>Mendoza · Argentina</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-10 hidden md:block max-w-xs">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-lg">
                  <img
                    src="/avion.jpeg"
                    alt="Retrato contacto"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120} className="md:col-span-7">
            <form
              action="https://formspree.io/f/mvznrpwk"
              method="POST"
              className="space-y-8 border border-border p-8 md:p-10"
            >
              {[
                { id: "nombre", label: "Nombre", type: "text" },
                { id: "email", label: "Email", type: "email" },
                { id: "asunto", label: "Asunto", type: "text" },
              ].map((f) => (
                <div key={f.id}>
                  <label
                    htmlFor={f.id}
                    className="block text-[10px] uppercase tracking-[0.28em] text-muted-foreground"
                  >
                    {f.label}
                  </label>

                  <input
                    id={f.id}
                    name={f.id}
                    type={f.type}
                    required
                    className="mt-3 w-full border-0 border-b border-border bg-transparent py-2 text-foreground outline-none transition-colors focus:border-primary"
                  />
                </div>
              ))}

              <div>
                <label
                  htmlFor="mensaje"
                  className="block text-[10px] uppercase tracking-[0.28em] text-muted-foreground"
                >
                  Mensaje
                </label>

                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={5}
                  required
                  className="mt-3 w-full resize-none border-0 border-b border-border bg-transparent py-2 text-foreground outline-none transition-colors focus:border-primary"
                />
              </div>

              <button
                type="submit"
                className="group inline-flex items-center gap-3 border border-primary/60 px-6 py-3 text-xs uppercase tracking-[0.28em] text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Enviar mensaje
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </form>
          </Reveal>

        </div>
      </div>
    </section>
  );
}