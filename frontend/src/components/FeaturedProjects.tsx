import { GitHubMark } from './icons';

interface FeaturedProject {
  name: string;
  description: string;
  stack: string[];
  repo: string;
}

/** Os cinco projetos em destaque do perfil do GitHub de Tiago Santos. */
const PROJECTS: FeaturedProject[] = [
  {
    name: 'Gnosis IA',
    description:
      'Plataforma de estudos com Inteligência Artificial — gera materiais a partir do conteúdo do usuário.',
    stack: ['Node.js', 'PostgreSQL', 'React', 'React Native'],
    repo: 'https://github.com/Tyago-santos/ia_study',
  },
  {
    name: 'Polearn',
    description:
      'Plataforma de aprendizado de idiomas com questões geradas por Inteligência Artificial.',
    stack: ['React', 'TypeScript', 'Firebase'],
    repo: 'https://github.com/Tyago-santos/polearn',
  },
  {
    name: 'Nexus CRM',
    description:
      'CRM multi-tenant com WhatsApp e agentes de IA para clientes, leads e vendas.',
    stack: ['TypeScript', 'Fastify', 'React', 'Supabase', 'Gemini'],
    repo: 'https://github.com/Tyago-santos/nexus-crm',
  },
  {
    name: 'Libras IA',
    description: 'Tradutor de português para Libras com avatar 3D — fala, texto e sinais.',
    stack: ['TypeScript', 'React Native', 'Expo', 'Fastify', 'Gemini'],
    repo: 'https://github.com/Tyago-santos/libras-ai',
  },
  {
    name: 'Domino Vittas',
    description:
      'Dashboard de dominó com mesa jogável, estatísticas, ranking e duplas em tempo real.',
    stack: ['React', 'TypeScript', 'Firebase', 'Vitest'],
    repo: 'https://github.com/Tyago-santos/domino',
  },
];

/** Seção "Projetos em destaque" com cards no estilo repositório do GitHub. */
export function FeaturedProjects() {
  return (
    <section aria-labelledby="projetos-destaque" className="mt-12">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
        <h2 id="projetos-destaque" className="text-lg font-bold text-heading">
          ⭐ Projetos em destaque
        </h2>
        <a
          href="https://github.com/Tyago-santos?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="text-xs text-muted transition hover:text-accent-blue"
        >
          Ver todos os repositórios →
        </a>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <a
            key={project.name}
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col gap-3 rounded-xl border border-line bg-surface p-4 transition hover:-translate-y-0.5 hover:border-accent-green/60 hover:bg-subtle"
          >
            <span className="flex items-center gap-2">
              <span className="text-accent-blue transition group-hover:text-accent-green">
                <GitHubMark className="h-4 w-4" />
              </span>
              <span className="text-sm font-semibold text-heading transition group-hover:text-accent-blue">
                {project.name}
              </span>
            </span>

            <p className="flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

            <span className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line px-2 py-px text-[11px] text-muted"
                >
                  {tech}
                </span>
              ))}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
