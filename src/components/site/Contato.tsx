import { site } from "@/content/site";
import { Foto, Wrap } from "./ui";

const H4 = ({ children }: { children: string }) => (
  <h4 className="mb-2.5 text-xs font-semibold tracking-[0.22em] text-cinza uppercase">{children}</h4>
);

export function Contato() {
  const { endereco, horarios, whatsapp, instagram } = site;
  const zap = whatsapp.numero ? `https://wa.me/${whatsapp.numero}` : undefined;
  return (
    <section id="contato" className="scroll-mt-4 py-18 md:py-28">
      <Wrap className="grid gap-7.5 text-[17px] leading-relaxed md:grid-cols-[1fr_1fr_1.4fr] md:gap-12">
        <div>
          <H4>Endereço</H4>
          <p>{endereco.linha1}<br />{endereco.linha2}</p>
        </div>
        <div>
          <H4>Horários</H4>
          <p>{horarios.map((h) => (<span key={h.dias} className="block">{h.dias} · {h.horas}</span>))}</p>
          <div className="mt-6.5"><H4>Contato</H4></div>
          <p>
            {zap ? <a href={zap} className="underline-offset-4 hover:underline">{whatsapp.exibicao}</a> : whatsapp.exibicao}
            <br />
            {instagram.url ? <a href={instagram.url} className="underline-offset-4 hover:underline">{instagram.usuario}</a> : instagram.usuario}
          </p>
        </div>
        {endereco.mapaUrl ? (
          <iframe src={endereco.mapaUrl} title="Mapa da Subúrbio Barbearia" loading="lazy" className="aspect-[16/10] w-full border-0" />
        ) : (
          <Foto alt="" legenda="Mapa" icone="mapa" className="aspect-[16/10] w-full" />
        )}
      </Wrap>
    </section>
  );
}
