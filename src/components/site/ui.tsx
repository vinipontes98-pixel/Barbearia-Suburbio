import type { ReactNode } from "react";
import { site } from "@/content/site";

export const Wrap = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-[min(1240px,100%-40px)] ${className}`}>{children}</div>
);

const base =
  "inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full px-6.5 text-[15px] font-semibold transition-opacity hover:opacity-85";
const variants = {
  escuro: "bg-tinta text-papel",
  claro: "bg-papel text-tinta",
  contorno: "border-[1.5px] border-tinta text-tinta",
};

export function BotaoAgendar({ children = "Agendar horário", variant = "escuro", className = "" }: { children?: ReactNode; variant?: keyof typeof variants; className?: string }) {
  const url = site.agendamentoUrl || "#agendar";
  const externo = url.startsWith("http");
  return (
    <a href={url} {...(externo ? { target: "_blank", rel: "noopener" } : {})} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </a>
  );
}

export function LinkBotao({ href, children, variant = "contorno" }: { href: string; children: ReactNode; variant?: keyof typeof variants }) {
  return <a href={href} className={`${base} ${variants[variant]}`}>{children}</a>;
}

export function TituloSecao({ rotulo, titulo, texto }: { rotulo: string; titulo: string; texto?: string }) {
  return (
    <div className="mb-8 md:mb-12 md:grid md:grid-cols-[1fr_2fr] md:gap-15">
      <div className="mb-2.5 font-serif text-base font-medium text-cinza">{rotulo}</div>
      <div>
        <h2 className="font-serif text-[clamp(38px,10vw,64px)] leading-[1.05] font-bold tracking-[-0.015em]">{titulo}</h2>
        {texto && <p className="mt-3 max-w-[520px] text-cinza-2">{texto}</p>}
      </div>
    </div>
  );
}

const icones = {
  camera: (
    <>
      <rect x="3" y="6" width="18" height="14" rx="2" />
      <circle cx="12" cy="13" r="3.5" />
      <path d="M8 6l1.5-2h5L16 6" />
    </>
  ),
  pessoa: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
    </>
  ),
  mapa: (
    <>
      <path d="M12 21s-7-6.5-7-12a7 7 0 0114 0c0 5.5-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </>
  ),
};

/** Foto da barbearia, ou espaço reservado enquanto ela não chega. */
export function Foto({ src, alt, legenda, icone = "camera", className = "" }: { src?: string; alt: string; legenda: string; icone?: keyof typeof icones; className?: string }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />;
  return (
    <div className={`flex flex-col items-center justify-center gap-2 border border-[#d3cec4] bg-papel-2 p-3 text-center text-xs tracking-[0.14em] text-cinza-3 uppercase ${className}`}>
      <svg viewBox="0 0 24 24" className="size-8 fill-none stroke-current stroke-[1.5]" aria-hidden="true">{icones[icone]}</svg>
      {legenda}
    </div>
  );
}
