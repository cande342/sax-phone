import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/sections/Hero";
import { Biografia } from "@/components/sections/Biografia";
import { Proyectos } from "@/components/sections/Proyectos";
import { Bandas } from "@/components/sections/Bandas";
import { Galeria } from "@/components/sections/Galeria";
import { Contacto } from "@/components/sections/Contacto";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ignacio Echazú — Saxofonista y Director de Banda" },
      {
        name: "description",
        content:
          "Portfolio del saxofonista y director Ignacio Echazú. Trayectoria solista, ensembles y dirección de bandas militares de distintas bases aéreas.",
      },
      { property: "og:title", content: "Ignacio Echazú — Saxofonista y Director de Banda" },
      {
        property: "og:description",
        content:
          "Portfolio del saxofonista y director Ignacio Echazú. Solista, ensembles y dirección de bandas militares.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Biografia />
        <Proyectos />
        <Bandas />
        <Galeria />
        <Contacto />
      </main>
      <Footer />
    </div>
  );
}
