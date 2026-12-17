import { fotos } from "@/content/site";
import { BotaoAgendar, Foto, LinkBotao, Wrap } from "./ui";

export function Hero() {
  return (
    <Wrap className="grid gap-9 pt-11 pb-16 md:grid-cols-[1.05fr_1fr] md:items-center md:gap-15 md:pt-20 md:pb-25">
      <div>
        <div className="mb-5 flex items-center gap-3 text-xs tracking-[0.26em] text-cinza uppercase before:h-px before:w-8 before:bg-tinta">
          Barbearia de bairro
        </div>
        <h1 className="font-serif text-[clamp(46px,12.5vw,86px)] leading-[1.02] font-bold tracking-[-0.02em]">
          Corte, estilo e <i className="font-medium">atitude</i> na cadeira certa.
        </h1>
        <p className="mt-5.5 mb-7 max-w-[500px] text-[17px] leading-relaxed text-cinza-2 md:text-[19px]">
          Atendimento com hora marcada, equipe de confiança e preço justo. Agende online e escolha seu barbeiro.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <BotaoAgendar>Agendar horário →</BotaoAgendar>
          <LinkBotao href="#servicos">Ver preços</LinkBotao>
        </div>
      </div>
      <Foto
        src={fotos.principal}
        alt="Subúrbio Barbearia"
        legenda="Foto principal da barbearia"
        className="aspect-[4/5] w-full rounded-t-full md:aspect-auto md:h-[620px]"
      />
    </Wrap>
  );
}
