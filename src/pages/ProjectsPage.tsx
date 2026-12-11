import { ExternalLink, Github, Star, Calendar } from "lucide-react";
import PageTransition from "../components/PageTransition";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import { projects, type Project } from "../content/projects";
import { usePageMeta } from "../hooks/usePageMeta";

const ProjectLinks = ({ slug, title, liveUrl, codeUrl }: { slug: string; title: string; liveUrl?: string; codeUrl?: string }) => (
  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
    <a
      href={`/projetos/${slug}`}
      aria-label={`Ver detalhes do projeto ${title}`}
      className="group inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-accent-text"
    >
      Detalhes
      <ExternalLink
        size={13}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
    {liveUrl && (
      <a
        href={liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-accent-text"
      >
        Ver projeto
        <ExternalLink
          size={13}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </a>
    )}
    {codeUrl && (
      <a
        href={codeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-ink-mute hover:text-ink transition-colors"
      >
        <Github size={13} aria-hidden="true" />
        Código
      </a>
    )}
  </div>
);

const FeaturedCard = ({
  project,
  index,
  headingLevel = 3,
}: {
  project: Project;
  index: number;
  headingLevel?: 2 | 3;
}) => {
  const HeadingTag = headingLevel === 2 ? "h2" : "h3";
  return (
  <Reveal delay={index}>
    <article className="grid grid-cols-1 md:grid-cols-[1.05fr_1fr]">
      <div className="project-featured-media relative aspect-[16/10] min-h-0 overflow-hidden border-b border-line bg-card2 group md:aspect-auto md:min-h-full md:border-b-0 md:border-r">
        <img
          src={project.image}
          alt={`Preview do projeto ${project.title}`}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 mb-2.5">
            <HeadingTag className="section-title">{project.title}</HeadingTag>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent-wash border border-line font-mono text-[0.6rem] uppercase tracking-[0.06em] text-accent-text">
              <Star size={10} fill="currentColor" aria-hidden="true" />
              destaque
            </span>
          </div>

          <p className="text-ink-soft text-sm leading-relaxed mb-4">
            {project.description}
          </p>

          {project.problem && (
            <div className="mb-3">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-accent-text mb-1">
                O problema
              </p>
              <p className="text-ink-soft text-sm leading-relaxed">
                {project.problem}
              </p>
            </div>
          )}

          {project.solution && (
            <div className="mb-3">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-accent-text mb-1">
                A solução
              </p>
              <p className="text-ink-soft text-sm leading-relaxed">
                {project.solution}
              </p>
            </div>
          )}

          {project.highlights && project.highlights.length > 0 && (
            <ul className="space-y-1.5 mb-4">
              {project.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 text-ink-soft text-sm leading-relaxed"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent-text shrink-0"
                    aria-hidden="true"
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>

          <p className="flex items-center gap-4 meta mb-5">
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={11} aria-hidden="true" />
              {project.date}
            </span>
          </p>

          <ProjectLinks slug={project.slug} title={project.title} liveUrl={project.liveUrl} codeUrl={project.codeUrl} />
      </div>
    </article>
  </Reveal>
  );
};

const SecondaryCard = ({
  project,
  index,
  headingLevel = 3,
}: {
  project: Project;
  index: number;
  headingLevel?: 2 | 3;
}) => {
  const HeadingTag = headingLevel === 2 ? "h2" : "h3";
  return (
  <Reveal delay={index} className="h-full">
    <article className="group flex h-full flex-col">
      <div className="relative aspect-video overflow-hidden border-b border-line bg-card2">
        <img
          src={project.image}
          alt={`Preview do projeto ${project.title}`}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3 mb-2">
          <HeadingTag className="card-title">{project.title}</HeadingTag>
          <span className="meta">{project.date}</span>
        </div>

        <p className="text-ink-soft text-[0.85rem] leading-relaxed mb-3">
          {project.description}
        </p>

        {project.problem && (
          <div className="mb-2">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-accent-text mb-0.5">
              O problema
            </p>
            <p className="text-ink-soft text-[0.82rem] leading-relaxed">
              {project.problem}
            </p>
          </div>
        )}

        {project.solution && (
          <div className="mb-2">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-accent-text mb-0.5">
              A solução
            </p>
            <p className="text-ink-soft text-[0.82rem] leading-relaxed">
              {project.solution}
            </p>
          </div>
        )}

        {project.highlights && project.highlights.length > 0 && (
          <ul className="space-y-1 mb-3">
            {project.highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-2 text-ink-soft text-[0.82rem] leading-relaxed"
              >
                <span
                  className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent-text shrink-0"
                  aria-hidden="true"
                />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto">
          <ProjectLinks slug={project.slug} title={project.title} liveUrl={project.liveUrl} codeUrl={project.codeUrl} />
        </div>
      </div>
    </article>
  </Reveal>
  );
};

const ProjectsPage = ({ asPage = false }: { asPage?: boolean }) => {
  usePageMeta(
    asPage ? "Projetos — Samuel" : "Samuel | Desenvolvedor Full-Stack",
    asPage
      ? "Projetos de Samuel: SamutegDev, TaskNest e DevBox CLI, com problema, solução e links."
      : "Samuel — Desenvolvedor Full-Stack. Portfólio com projetos, habilidades e serviços de desenvolvimento web, automação e design.",
  );
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  // On the standalone page the title is the only h1, so featured projects are
  // h2 and "Outros projetos" is an h2 section above the remaining h3 cards.
  const featuredHeadingLevel = asPage ? 2 : 3;
  const OthersHeadingTag = asPage ? "h2" : "h3";

  return (
    <PageTransition>
      <section className="page-section">
        <div className="frame border-b border-line">
          <SectionHeader
            eyebrow="meu trabalho"
            title="Projetos"
            titleAs={asPage ? "h1" : "h2"}
            description="Uma seleção dos projetos que mais representam minhas habilidades e paixão por desenvolver soluções impactantes."
          />

          {featured.map((project, i) => (
            <div key={project.title} className="border-b border-line">
              <FeaturedCard project={project} index={i} headingLevel={featuredHeadingLevel} />
            </div>
          ))}

          <div className="border-b border-line px-4 sm:px-6 py-3.5">
            <OthersHeadingTag className="section-title">Outros projetos</OthersHeadingTag>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-line">
            {rest.map((project, i) => (
              <div
                key={project.title}
                className={`border-line ${i % 2 === 0 ? "md:border-r" : ""} ${
                  i > 0 ? "border-t md:border-t-0" : ""
                } ${i >= 2 ? "md:border-t" : ""}`}
              >
                <SecondaryCard project={project} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default ProjectsPage;
