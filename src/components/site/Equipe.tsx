import { barbeiros } from "@/content/site";
import { Foto, TituloSecao, Wrap } from "./ui";

export function Equipe() {
  return (
    <section id="equipe" className="scroll-mt-4 pb-18 md:pb-28">
      <Wrap>
        <TituloSecao rotulo="Equipe" titulo="Quem cuida do seu visual" />
        <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3.5 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-7.5 md:overflow-visible md:px-0">
          {barbeiros.map((b) => (
            <div key={b.nome} className="flex-[0_0_76%] snap-start">
              <Foto src={b.foto} alt={b.nome} legenda="Foto do barbeiro" icone="pessoa" className="aspect-[4/5] w-full rounded-t-full" />
              <h3 className="mt-4 font-serif text-[26px] leading-tight font-bold md:text-3xl">{b.nome}</h3>
              <span className="text-sm text-cinza">Barbeiro</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[13px] text-cinza-3 md:hidden">Arraste para o lado →</p>
      </Wrap>
    </section>
  );
}
