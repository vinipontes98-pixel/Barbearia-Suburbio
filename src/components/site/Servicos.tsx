import { servicos } from "@/content/site";
import { TituloSecao, Wrap } from "./ui";

export function Servicos() {
  return (
    <section id="servicos" className="scroll-mt-4 py-18 md:py-28">
      <Wrap>
        <TituloSecao rotulo="Serviços" titulo="Tabela de preços" texto="Os mesmos serviços e tempos do agendamento online." />
        <ul className="border-t-[1.5px] border-tinta">
          {servicos.map((s, i) => (
            <li
              key={s.nome}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 border-b border-linha py-4.5 md:grid-cols-[70px_1fr_140px_140px] md:py-6"
            >
              <span className="hidden font-serif text-[17px] font-medium text-cinza-3 md:block">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-lg leading-snug font-semibold md:text-[22px]">{s.nome}</span>
              <span className="col-start-1 row-start-2 text-sm text-cinza md:col-auto md:row-auto">{s.minutos} min</span>
              <span className="col-start-2 row-span-2 row-start-1 font-serif text-[26px] font-bold whitespace-nowrap md:col-auto md:row-auto md:text-right md:text-3xl">
                R$ {s.preco}
              </span>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
