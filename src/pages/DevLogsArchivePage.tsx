import { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, Search } from "lucide-react";
import PageTransition from "../components/PageTransition";
import Reveal from "../components/Reveal";
import {
  formatLogDate,
  logPosts,
  type LogPost,
} from "../content/logs";
import { usePageMeta } from "../hooks/usePageMeta";

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const PostCard = ({
  post,
  onTagClick,
}: {
  post: LogPost;
  onTagClick: (tag: string) => void;
}) => (
  <article className="flex h-full flex-col">
    {post.image && (
      <div className="border-b border-line bg-card2">
        <img
          src={post.image}
          alt=""
          loading="lazy"
          className="aspect-[16/8] w-full object-cover"
        />
      </div>
    )}
    <div className="flex flex-1 flex-col px-4 py-6 sm:px-6">
      {post.date && <p className="meta mb-2.5">{formatLogDate(post.date)}</p>}
      <h2 className="section-title mb-2">
        <a href={`/log/${post.slug}`} className="transition-colors hover:text-accent-text">
          {post.title}
        </a>
      </h2>
      <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-ink-soft">
        {post.description}
      </p>

      {post.tags.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onTagClick(tag)}
              aria-label={`Filtrar por ${tag}`}
              className="tag min-h-[44px] min-w-[44px] justify-center transition-colors hover:border-accent hover:text-accent-text"
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      <div className="mt-auto flex items-center justify-between gap-3">
        <a
          href={`/log/${post.slug}`}
          className="group inline-flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-ink-mute transition-colors hover:text-accent-text"
        >
          Ler artigo
          <ArrowUpRight
            size={12}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-ink-mute">
          {post.readingTime} min de leitura
        </span>
      </div>
    </div>
  </article>
);

const DevLogsArchivePage = () => {
  usePageMeta(
    "Dev Logs — Samuel",
    "Arquivo de dev logs de Samuel: artigos técnicos sobre o que ele constrói e aprende.",
  );

  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of logPosts) {
      for (const item of post.tags) counts.set(item, (counts.get(item) ?? 0) + 1);
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([item]) => item);
  }, []);

  const visible = useMemo(() => {
    const term = normalize(query.trim());
    return logPosts.filter((post) => {
      if (tag && !post.tags.includes(tag)) return false;
      if (!term) return true;
      const haystack = normalize(
        `${post.title} ${post.description} ${post.tags.join(" ")}`,
      );
      return haystack.includes(term);
    });
  }, [query, tag]);

  const hasFilters = query.trim() !== "" || tag !== null;
  const clearFilters = () => {
    setQuery("");
    setTag(null);
  };

  return (
    <PageTransition>
      <section className="page-section">
        <div className="frame border-b border-line">
          <div className="border-b border-line px-4 py-5 sm:px-6">
            <a
              href="/#devlogs"
              className="group inline-flex items-center gap-2 rounded-lg border border-line-strong min-h-[44px] px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink-mute hover:bg-wash"
            >
              <ArrowLeft
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-x-0.5"
              />
              Voltar ao início
            </a>
            <p className="eyebrow mb-3 mt-8">arquivos</p>
            <h1 className="section-title">Dev Logs</h1>
            <p className="page-subtitle mt-3">
              Todos os artigos e registros sobre o que estou construindo e
              aprendendo. Busque por título ou filtre por tag.
            </p>
          </div>

          <div className="border-b border-line px-4 py-5 sm:px-6">
            <div className="w-full max-w-md">
              <label htmlFor="devlog-search" className="field">
                <span className="inline-flex items-center gap-1.5">
                  <Search size={14} aria-hidden="true" />
                  Buscar nos dev logs
                </span>
                <input
                  id="devlog-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Ex: Go, TaskNest, Linux…"
                />
              </label>
            </div>

            {allTags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filtrar por tag">
                <button
                  type="button"
                  aria-pressed={tag === null}
                  onClick={() => setTag(null)}
                  className={`tag min-h-[44px] min-w-[44px] justify-center transition-colors ${
                    tag === null
                      ? "border-accent bg-accent-wash text-accent-text"
                      : "hover:border-line-strong hover:text-ink"
                  }`}
                >
                  Todas
                </button>
                {allTags.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={tag === item}
                    onClick={() => setTag(item === tag ? null : item)}
                    className={`tag min-h-[44px] min-w-[44px] justify-center transition-colors ${
                      tag === item
                        ? "border-accent bg-accent-wash text-accent-text"
                        : "hover:border-line-strong hover:text-ink"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}

            <p aria-live="polite" className="meta mt-4">
              {visible.length === logPosts.length
                ? `${logPosts.length} artigos`
                : `${visible.length} de ${logPosts.length} artigos`}
              {tag ? ` em ${tag}` : ""}
            </p>
          </div>

          {visible.length > 0 ? (
            <div className="grid grid-cols-1 border-b border-line md:grid-cols-2">
              {visible.map((post, i) => (
                <div
                  key={post.slug}
                  className={`border-line ${
                    i % 2 === 0 ? "md:border-r" : ""
                  } ${i !== 0 ? "border-t md:border-t-0" : ""} ${
                    i >= 2 ? "md:border-t" : ""
                  }`}
                >
                  <Reveal delay={Math.min(i, 3)} className="h-full">
                    <PostCard post={post} onTagClick={setTag} />
                  </Reveal>
                </div>
              ))}
            </div>
          ) : (
            <div className="border-b border-line px-4 py-16 text-center sm:px-6">
              <h2 className="section-title mb-2">Nenhum artigo encontrado</h2>
              <p className="mx-auto mb-6 max-w-md text-sm leading-relaxed text-ink-soft">
                Nada bate com essa busca neste filtro. Tente outro termo ou limpe os filtros.
              </p>
              <button type="button" onClick={clearFilters} className="btn-primary">
                Limpar busca e filtros
              </button>
            </div>
          )}

          {hasFilters && visible.length > 0 && (
            <div className="px-4 py-5 sm:px-6">
              <button
                type="button"
                onClick={clearFilters}
                className="font-mono text-[0.65rem] uppercase tracking-[0.08em] text-ink-mute transition-colors hover:text-accent-text"
              >
                Limpar busca e filtros
              </button>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
};

export default DevLogsArchivePage;
