import { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpRight, Search } from "lucide-react";
import PageTransition from "../components/PageTransition";
import Reveal from "../components/Reveal";
import {
  certificateAreas,
  certificates,
  type Certificate,
  type CertificateArea,
} from "../content/certificates";
import { usePageMeta } from "../hooks/usePageMeta";

type AreaFilter = CertificateArea | "Todas";

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const CertificateCard = ({ certificate }: { certificate: Certificate }) => (
  <article className="flex h-full flex-col">
    <div className="border-b border-line bg-card2">
      <img
        src={certificate.image}
        alt={certificate.imageAlt}
        loading="lazy"
        className="aspect-[4/3] w-full object-contain object-center"
      />
    </div>
    <div className="flex flex-1 flex-col p-5">
      <p className="eyebrow mb-2">certificação</p>
      <h2 className="card-title mb-3">{certificate.title}</h2>
      <div className="mb-4 flex flex-wrap gap-1.5">
        <span className="tag">{certificate.area}</span>
        <span className="tag">{certificate.issuer}</span>
        {certificate.year && <span className="tag">{certificate.year}</span>}
      </div>
      {certificate.pdf ? (
        <a
          href={certificate.pdf}
          target="_blank"
          rel="noreferrer"
          className="group mt-auto inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-ink-mute transition-colors hover:text-accent-text"
        >
          Ver certificado (PDF)
          <ArrowUpRight
            size={13}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      ) : (
        <p className="mt-auto font-mono text-[0.65rem] uppercase tracking-[0.08em] text-ink-mute">
          Somente prévia da imagem
        </p>
      )}
    </div>
  </article>
);

const CertificatesPage = () => {
  usePageMeta(
    "Certificados — Samuel",
    "Certificados de Samuel: Java, Spring Boot, Node.js e IA, com prévia e PDF quando disponível.",
  );

  const [query, setQuery] = useState("");
  const [area, setArea] = useState<AreaFilter>("Todas");

  const visible = useMemo(() => {
    const term = normalize(query.trim());
    return certificates.filter((certificate) => {
      if (area !== "Todas" && certificate.area !== area) return false;
      if (!term) return true;
      const haystack = normalize(
        `${certificate.title} ${certificate.issuer} ${certificate.area}`,
      );
      return haystack.includes(term);
    });
  }, [query, area]);

  const hasFilters = query.trim() !== "" || area !== "Todas";
  const clearFilters = () => {
    setQuery("");
    setArea("Todas");
  };

  return (
    <PageTransition>
      <section className="page-section">
        <div className="frame border-b border-line">
          <div className="border-b border-line px-4 py-5 sm:px-6">
            <a
              href="/#experiences"
              className="group inline-flex items-center gap-2 rounded-lg border border-line-strong min-h-[44px] px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink-mute hover:bg-wash"
            >
              <ArrowLeft
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-x-0.5"
              />
              Voltar para a experiência
            </a>
            <p className="eyebrow mb-3 mt-8">minha trajetória</p>
            <h1 className="section-title">Certificados</h1>
            <p className="page-subtitle mt-3">
              Cursos concluídos com prévia do documento. Quando o PDF está no
              repositório, o botão abre o arquivo original.
            </p>
          </div>

          <div className="border-b border-line px-4 py-5 sm:px-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="w-full max-w-md">
                <label htmlFor="certificate-search" className="field">
                  <span className="inline-flex items-center gap-1.5">
                    <Search size={14} aria-hidden="true" />
                    Buscar certificado
                  </span>
                  <input
                    id="certificate-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Ex: Java, Rocketseat, IA…"
                  />
                </label>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por área">
                {(["Todas", ...certificateAreas] as AreaFilter[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={area === option}
                    onClick={() => setArea(option)}
                    className={`tag min-h-[44px] min-w-[44px] justify-center transition-colors ${
                      area === option
                        ? "border-accent bg-accent-wash text-accent-text"
                        : "hover:border-line-strong hover:text-ink"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <p aria-live="polite" className="meta mt-4">
              {visible.length === certificates.length
                ? `${certificates.length} certificados`
                : `${visible.length} de ${certificates.length} certificados`}
            </p>
          </div>

          {visible.length > 0 ? (
            <div className="grid grid-cols-1 border-b border-line md:grid-cols-2">
              {visible.map((certificate, i) => (
                <div
                  key={certificate.id}
                  className={`border-line ${
                    i % 2 === 0 ? "md:border-r" : ""
                  } ${i !== 0 ? "border-t md:border-t-0" : ""} ${
                    i >= 2 ? "md:border-t" : ""
                  }`}
                >
                  <Reveal delay={Math.min(i, 3)} className="h-full">
                    <CertificateCard certificate={certificate} />
                  </Reveal>
                </div>
              ))}
            </div>
          ) : (
            <div className="border-b border-line px-4 py-16 text-center sm:px-6">
              <h2 className="section-title mb-2">Nenhum certificado encontrado</h2>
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

export default CertificatesPage;
