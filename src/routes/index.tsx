import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Servicos } from "@/components/site/Servicos";
import { Equipe } from "@/components/site/Equipe";
import { Galeria } from "@/components/site/Galeria";
import { Agendar } from "@/components/site/Agendar";
import { Contato } from "@/components/site/Contato";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="bg-tinta px-5 py-13 text-center md:py-18">
          <img src="/logo-white.png" alt="" className="mx-auto w-[min(76vw,420px)] md:h-48 md:w-auto" />
        </div>
        <Servicos />
        <Equipe />
        <Galeria />
        <Agendar />
        <Contato />
      </main>
      <Footer />
    </>
  );
}
