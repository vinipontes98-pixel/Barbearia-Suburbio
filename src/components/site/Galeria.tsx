import { fotos } from "@/content/site";
import { Foto, TituloSecao, Wrap } from "./ui";

export function Galeria() {
  return (
    <section id="galeria" className="scroll-mt-4 pb-18 md:pb-28">
      <Wrap>
        <TituloSecao rotulo="Galeria" titulo="Dentro da Subúrbio" texto="Fotos do espaço e dos cortes da casa." />
        <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
          {fotos.galeria.map((src, i) => (
            <Foto
              key={i}
              src={src}
              alt={`Foto ${i + 1} da Subúrbio Barbearia`}
              legenda="Sua foto aqui"
              className={`aspect-[3/4] w-full ${i % 2 ? "translate-y-7 md:translate-y-15" : ""}`}
            />
          ))}
        </div>
      </Wrap>
    </section>
  );
}
