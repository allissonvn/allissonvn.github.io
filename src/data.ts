// Edite aqui: o site inteiro lê estes dados.
export const profile = {
  name: "Allisson Viana",
  github: "allissonvn",
  lead: "Desenvolvedor de software. Escrevo código em TypeScript, Python e Java.",
  about: [
    "Gosto de transformar problemas em código que funciona e que outras pessoas conseguem manter.",
    "Trabalho com mais de uma linguagem porque cada projeto pede uma ferramenta diferente. Estou sempre aprendendo e lendo código de outros projetos.",
  ],
  stack: ["TypeScript", "Python", "Java", "Git", "GitHub"],
  contact: "Quer falar sobre um projeto ou oportunidade? O jeito mais rápido de me encontrar é pelo GitHub.",
};

export type Project = {
  name: string; // nome do repositório
  lang: string;
  description: string;
  forkOf?: string; // preencha se for fork
};

export const projects: Project[] = [
  { name: "acex", lang: "Python", description: "Projeto em Python. Código e README no repositório." },
  { name: "MRU", lang: "Java", description: "Projeto em Java. Código e README no repositório." },
  { name: "BuscaA", lang: "Java", description: "Projeto em Java. Código e README no repositório." },
];
