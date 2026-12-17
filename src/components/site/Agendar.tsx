import { BotaoAgendar, Wrap } from "./ui";

const passos = ["Escolha o serviço", "Escolha o barbeiro", "Escolha dia e horário", "Pronto, é só chegar"];

export function Agendar() {
  return (
    <section id="agendar" className="mt-7 scroll-mt-0 bg-tinta py-18 text-papel md:mt-15 md:py-28">
      <Wrap className="grid gap-9 md:grid-cols-[1.3fr_1fr] md:items-center md:gap-20">
        <div>
          <h2 className="font-serif text-[clamp(42px,11vw,76px)] leading-[1.05] font-bold tracking-[-0.015em]">Agende em menos de um minuto.</h2>
          <p className="mt-4.5 mb-6.5 text-[17px] text-[#b9b4aa]">Sem ligação e sem espera. Você escolhe tudo pelo celular e recebe o lembrete.</p>
          <BotaoAgendar variant="claro">Agendar agora →</BotaoAgendar>
        </div>
        <ol>
          {passos.map((p, i) => (
            <li key={p} className="flex gap-4.5 border-b border-[#333] py-4.5 text-[17px] last:border-0">
              <b className="w-5.5 font-serif text-xl font-medium text-cinza-3">{i + 1}</b>
              {p}
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}
