export const profile = {
  name: "Allisson Viana",
  github: "allissonvn",
  email: "allissonviana2@gmail.com",
  linkedin: "https://www.linkedin.com/in/allisson-viana-04639026b/",
  role: "Desenvolvedor Back-End Júnior",
  lead: "Construo APIs e aplicações em Java e Node.js, com atenção à clareza do código e às necessidades de quem usa o sistema.",
  about:
    "Antes de direcionar minha carreira para o desenvolvimento, passei dois anos em suporte técnico. Essa experiência me ensinou a investigar a causa dos problemas, documentar soluções e explicar assuntos técnicos com clareza. Hoje, levo essa prática para o desenvolvimento com foco em depuração, comunicação e experiência de uso.",
  location: "Vitória da Conquista, BA",
  objective: "Em busca de uma oportunidade como desenvolvedor back-end júnior ou estagiário.",
  education: [
    "Estudante de Sistemas de Informação — IFBA",
    "Técnico em Informática — IF Baiano",
  ],
  stack: {
    backend: ["Java", "Node.js", "Express", "Python", "FastAPI"],
    areas: [
      { name: "Bancos de dados", technologies: ["MongoDB", "PostgreSQL"] },
      { name: "Front-end e mobile", technologies: ["React", "TypeScript", "Flutter", "Dart"] },
      { name: "Ferramentas", technologies: ["Git", "GitHub", "Docker", "Vite"] },
    ],
  },
};

export type Project = {
  name: string;
  repository?: string;
  lang: string;
  description: string;
};

const agendaProject: Project = {
  name: "Agenda de Eventos do Campus",
  repository: "Agenda-Eventos-Campus",
  lang: "Flutter · Dart · Python · FastAPI · PostgreSQL · Docker",
  description:
    "Aplicativo desenvolvido no IFBA para consultar eventos do campus, filtrar palestras e oficinas, confirmar presença e comentar. Integra uma API REST com autenticação JWT e paginação de eventos e comentários.",
};

const serviceManagementProject: Project = {
  name: "Sistema de Gerenciamento de Serviços",
  repository: "Sistema-de-Gerenciamento-de-Servicos",
  lang: "Node.js · Express · MongoDB · React · Vite",
  description:
    "Sistema fullstack desenvolvido em equipe com Scrum para gerenciar serviços em motores elétricos. Inclui clientes, produtos, fornecedores, funcionários, estoque e serviços, com API REST, filtros, ordenação e inativação de registros.",
};

export const projects: Project[] = [
  agendaProject,
  serviceManagementProject,
  {
    name: "MRU",
    lang: "Java",
    description:
      "Simulador de sensores de ruído que ordena leituras e identifica pares com diferença de média acima de um limiar. O projeto também explora análise de complexidade (Big-O).",
  },
  {
    name: "BuscaA",
    lang: "Java",
    description:
      "Busca o menor caminho em um mapa de cidade virtual com ruas de mão única e dupla, comparando três heurísticas pelo custo e pelo número de nós expandidos.",
  },
];

export const backendExamples = [
  { project: serviceManagementProject, technologies: "Node.js · Express · MongoDB" },
  { project: agendaProject, technologies: "Python · FastAPI · PostgreSQL" },
];

export function projectRepositoryUrl(githubUrl: string, project: Project) {
  return `${githubUrl}/${encodeURIComponent(project.repository ?? project.name)}`;
}
