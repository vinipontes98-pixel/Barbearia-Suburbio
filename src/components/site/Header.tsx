import { BotaoAgendar, Wrap } from "./ui";

const links = [
  ["Serviços", "#servicos"],
  ["Equipe", "#equipe"],
  ["Fotos", "#galeria"],
  ["Contato", "#contato"],
];

export function Header() {
  return (
    <Wrap>
      <nav className="flex items-center justify-between gap-4 border-b border-tinta pt-[calc(14px+env(safe-area-inset-top))] pb-3.5 md:py-6.5">
        <a href="#" aria-label="Subúrbio Barbearia, início">
          <img src="/logo-black.png" alt="Subúrbio Barbearia" className="h-10 md:h-12" />
        </a>
        <ul className="hidden gap-10 text-[15px] font-medium md:flex">
          {links.map(([t, h]) => (
            <li key={h}><a href={h} className="hover:opacity-60">{t}</a></li>
          ))}
        </ul>
        <BotaoAgendar className="!min-h-11 !px-4.5 text-sm">Agendar</BotaoAgendar>
      </nav>
    </Wrap>
  );
}
