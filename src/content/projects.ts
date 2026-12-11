import devbox_print from "../assets/debox_print.webp";
import taskprint from "../assets/taskprint.webp";
import blog_print from "../assets/blog_print.png";

export type Project = {
  slug: string;
  title: string;
  description: string;
  problem: string;
  solution: string;
  highlights: string[];
  image: string;
  tags: string[];
  date: string;
  liveUrl?: string;
  codeUrl: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "samutegdev",
    title: "SamutegDev",
    description:
      "Blog pessoal e portfólio de projetos, com foco em performance, SEO e experiência do usuário. Desenvolvido com Astro.",
    problem:
      "Precisava de um único espaço que unificasse escrita técnica, documentação de projetos e o próprio portfólio, sem o overhead de um framework de blog genérico.",
    solution:
      "Construi um site estático com Astro e KeyStatic: renderização por build, assets otimizados automaticamente e rotas geradas a partir do conteúdo em markdown. A interface é leve, acessível e indexável por padrão.",
    highlights: [
      "Renderização estática por build com hidratação seletiva",
      "SEO por construtor: metadados, Open Graph e sitemap gerados a partir do conteúdo",
      "Editor de posts em markdown com destaque de sintaxe e headings gerados automaticamente",
    ],
    image: blog_print,
    tags: ["Astro", "Css", "React", "KeyStatic"],
    date: "Jan 2026",
    liveUrl: "https://samuteg-dev.vercel.app/",
    codeUrl: "https://github.com/Samuteg/SamutegDev",
    featured: true,
  },
  {
    slug: "tasknest",
    title: "TaskNest",
    description:
      "Sistema de gestão de tarefas e projetos com quadro Kanban nativo. Membros podem visualizar e mover tarefas entre estados — Pendente, Em Progresso e Concluído — de forma fluida e intuitiva.",
    problem:
      "Equipes pequenas precisavam de uma ferramenta de gestão que fosse simples o suficiente para adotar no dia a dia, mas com um quadro Kanban que não travasse em telas pequenas.",
    solution:
      "API em Node.js + Express com MongoDB para persistência e uma camada de Next.js que renderiza o quadro como uma grade fluida. Arrastar soltar entre colunas é feito com HTML5 drag-and-drop, sem dependências pesadas.",
    highlights: [
      "Quadro Kanban com arrastar-e-soltar nativo entre três estados",
      "Backend em Node.js/Express com MongoDB e rotas REST",
      "Layout responsivo que mantém a grade legível de mobile à desktop",
    ],
    image: taskprint,
    tags: ["Node.js", "Express", "MongoDB", "Next.js"],
    date: "Mar 2026",
    liveUrl: "https://task-nest-lac.vercel.app/",
    codeUrl: "https://github.com/Samuteg/TaskNest",
    featured: false,
  },
  {
    slug: "devbox-cli",
    title: "DevBox CLI",
    description:
      'CLI de alta performance feita em Go para eliminar a fricção do dia-a-dia de desenvolvimento. Scaffolding de arquiteturas, git best practices e automação do "boring stuff".',
    problem:
      "Configurar um novo projeto — estrutura de pastas, configs de git, linters, scripts de build — consome tempo que deveria ser gasto construindo.",
    solution:
      "CLI em Go com Cobra para argumentos e Viper para configuração: um comando inicia um novo projeto com a arquitetura desejada, aplica best practices de git e automatiza tarefas repetitivas. O Go garante binário único e startup instantâneo.",
    highlights: [
      "Scaffolding de arquiteturas com um único comando",
      "Binário estático em Go — sem runtime, sem instalação de dependências",
      "Integração com Promptui para interação interativa no terminal",
    ],
    image: devbox_print,
    tags: ["Go", "Cobra", "Viper", "Promptui", "Go-git"],
    date: "Jan 2026",
    codeUrl: "https://github.com/Samuteg/DevboxCLI",
    featured: false,
  },
];

export const projectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);
