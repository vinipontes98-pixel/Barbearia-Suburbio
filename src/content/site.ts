// Conteúdo do site. Troque os valores marcados com "PREENCHER" quando a barbearia enviar.

export const site = {
  nome: "Subúrbio Barbearia",
  slogan: "Corte • Estilo • Atitude",
  // Link do agendamento online (app atual da barbearia). PREENCHER com o link exato.
  agendamentoUrl: "",
  endereco: { linha1: "Rua da barbearia, 000", linha2: "Bairro · Cidade", mapaUrl: "" }, // PREENCHER
  horarios: [
    { dias: "Seg a Sex", horas: "00h às 00h" }, // PREENCHER
    { dias: "Sábado", horas: "00h às 00h" }, // PREENCHER
    { dias: "Domingo", horas: "fechado" }, // PREENCHER
  ],
  whatsapp: { exibicao: "(00) 00000-0000", numero: "" }, // PREENCHER (numero só dígitos, com 55)
  instagram: { usuario: "@suburbiobarbearia", url: "" }, // PREENCHER
};

export type Servico = { nome: string; minutos: number; preco: number };

export const servicos: Servico[] = [
  { nome: "Corte", minutos: 30, preco: 45 },
  { nome: "Corte raspado", minutos: 20, preco: 40 },
  { nome: "Barba", minutos: 20, preco: 35 },
  { nome: "Sobrancelha", minutos: 5, preco: 15 },
  { nome: "Pezinho", minutos: 5, preco: 20 },
  { nome: "Corte + sobrancelha", minutos: 30, preco: 60 },
  { nome: "Corte + barba", minutos: 45, preco: 80 },
  { nome: "Corte + barba + sobrancelha", minutos: 50, preco: 95 },
  { nome: "Corte + relaxamento", minutos: 40, preco: 80 },
  { nome: "Corte + luzes", minutos: 40, preco: 100 },
];

// foto: caminho em /public quando a barbearia enviar (ex.: "/equipe/walker.jpg").
export const barbeiros: { nome: string; foto?: string }[] = [
  { nome: "Walker Campelo Santos" },
  { nome: "Lk" },
  { nome: "Cristian" },
];

// Só fotos enviadas pela barbearia. Nada de banco de imagem.
export const fotos = {
  principal: undefined as string | undefined,
  galeria: [undefined, undefined, undefined, undefined] as (string | undefined)[],
};
