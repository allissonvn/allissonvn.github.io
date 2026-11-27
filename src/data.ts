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
  { name: "Sistema de Gerenciamento de Servicos", lang: "Node.js, Express, MongoDB, React, Vite", description: "Sistema fullstack em equipe (Scrum) para gerenciar serviços em motores elétricos: clientes, produtos, fornecedores, funcionários, estoque e serviços. API REST com filtros, ordenação e inativação de registros." },
  { name: "MRU", lang: "Java", description: "Simula sensores de ruído, ordena as leituras e identifica pares de sensores com diferença de média acima de um limiar. Inclui análise de complexidade (Big-O)." },
  { name: "BuscaA", lang: "Java", description: "Encontra o menor caminho em um mapa de cidade virtual com ruas de mão única e dupla. Compara 3 heurísticas pelo custo e pelos nós expandidos." },
];
