import { ArrowLeft, ArrowUpRight, Calendar, ExternalLink, Github } from "lucide-react";
import PageTransition from "../components/PageTransition";
import { projectBySlug, projects } from "../content/projects";
import { usePageMeta } from "../hooks/usePageMeta";

type ProjectDetailPageProps = {
  slug: string;
};

const BackLink = ({ href, label }: { href: string; label: string }) => (
  <a
    href={href}
    className="group inline-flex items-center gap-2 rounded-lg border border-line-strong min-h-[44px] px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink-mute hover:bg-wash"
  >
    <ArrowLeft
      size={15}
      aria-hidden="true"
      className="transition-transform duration-300 group-hover:-translate-x-0.5"
    />
    {label}
  </a>
);

const legSection = (
  title: string,
  text: string,
) => (
  <section aria-label={title}>
    <h2 className="meta mb-2 text-accent-text">{title}</h2>
    <p className="max-w-3xl text-[0.95rem] leading-relaxed text-ink-soft">{text}</p>
  </section>
);

const ProjectDetailPage = ({ slug }: ProjectDetailPageProps) => {
  const project = projectBySlug(slug);

  usePageMeta(
    project ? `${project.title} — Samuel` : "Projeto não encontrado — Samuel",
    project
      ? `${project.title}: ${project.description}`
      : "Este projeto não existe ou foi removido.",
  );

  if (!project) {
    return (
      <PageTransition>
        <section className="page-section">
          <div className="frame border-x border-b border-line px-4 py-20 text-center sm:px-6">
            <h1 className="page-title mb-3">Projeto não encontrado</h1>
            <p className="mb-6 text-sm text-ink-soft">
              Esse projeto não existe ou foi removido.
            </p>
            <a href="/projetos" className="btn-primary">
              <ArrowLeft size={16} aria-hidden="true" />
              Voltar para os projetos
            </a>
          </div>
        </section>
      </PageTransition>
    );
  }

  const others = projects.filter((item) => item.slug !== project.slug);

  return (
    <PageTransition>
      <section className="page-section">
        <div className="frame border-x border-b border-line">
          <article className="px-4 py-8 sm:px-8">
            <BackLink href="/projetos" label="Voltar para os projetos" />

            <p className="meta mt-10 mb-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={11} aria-hidden="true" />
                {project.date}
              </span>
              {project.featured && (
                <>
                  <span aria-hidden="true">•</span>
                  <span className="text-accent-text">Projeto em destaque</span>
                </>
              )}
            </p>

            <h1 className="page-title mb-5">{project.title}</h1>

            <div className="mb-6 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>

            <p className="mb-8 max-w-3xl text-base leading-[1.9] text-ink-soft sm:text-lg">
              {project.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Ver projeto
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-quiet"
              >
                <Github size={16} aria-hidden="true" />
                Código no GitHub
              </a>
            </div>

            <figure className="mt-10 mb-10 overflow-hidden rounded-xl border border-line bg-card2">
              <img
                src={project.image}
                alt={`Preview do projeto ${project.title}`}
                loading="eager"
                className="block h-auto w-full"
              />
            </figure>

            <div className="space-y-10">
              {legSection("O problema", project.problem)}
              {legSection("A solução", project.solution)}

              <section aria-label="Destaques">
                <h2 className="meta mb-3 text-accent-text">Destaques</h2>
                <ul className="max-w-3xl space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[0.95rem] leading-relaxed text-ink-soft"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-text"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </article>

          <nav aria-label="Outros projetos" className="border-t border-line">
            <div className="border-b border-line px-4 py-3.5 sm:px-6">
              <h2 className="section-title">Outros projetos</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2">
              {others.map((item, index) => (
                <a
                  key={item.slug}
                  href={`/projetos/${item.slug}`}
                  className={`group flex flex-col gap-1.5 px-4 py-5 transition-colors hover:bg-wash sm:px-6 ${
                    index === 0 ? "border-b border-line sm:border-b-0 sm:border-r" : ""
                  }`}
                >
                  <span className="meta">{item.date}</span>
                  <span className="card-title inline-flex items-center gap-1.5 group-hover:text-accent-text">
                    {item.title}
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                      className="text-ink-mute transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                  <span className="text-sm leading-relaxed text-ink-soft">
                    {item.description}
                  </span>
                </a>
              ))}
            </div>
          </nav>
        </div>
      </section>
    </PageTransition>
  );
};

export default ProjectDetailPage;
