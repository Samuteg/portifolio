import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@vercel/analytics/react";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Send, X } from "lucide-react";
import { LinkedinIcon, XIcon, InstagramIcon } from "../icons/SocialIcons";
import PageTransition from "../components/PageTransition";
import Reveal from "../components/Reveal";
import profile from "../assets/profile.webp";

const socials = [
  { icon: LinkedinIcon, href: "https://www.linkedin.com/in/samu-teg-b9002b385/", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/Samuteg", label: "GitHub" },
  { icon: XIcon, href: "https://x.com/Samuteg10", label: "X / Twitter" },
  { icon: InstagramIcon, href: "https://www.instagram.com/samuteg10/", label: "Instagram" },
];

const technologies = ["React", "TypeScript", "Node.js", "Java", "Go", "APIs"];
const WHATSAPP_NUMBER = "551158491828";

const HomePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const hireButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isModalOpen) return;

    closeButtonRef.current?.focus();
    const trigger = hireButtonRef.current;
    const dialog = dialogRef.current;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
        return;
      }

      if (event.key !== "Tab" || !dialog) return;

      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !dialog.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      trigger?.focus();
    };
  }, [isModalOpen]);

  const handleHireClick = () => {
    track("click_contact");
    setIsModalOpen(true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const text = `Olá, Samuel! Meu nome é ${formData.name} (${formData.email}).\n\nMensagem: ${formData.message}`;
    track("submit_contact_form");
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );

    setIsModalOpen(false);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <PageTransition>
      <section className="page-section">
        <div className="frame border-b border-line">
          <div className="flex items-center justify-between gap-4 border-b border-line px-4 sm:px-6 py-3">
            <p className="eyebrow">~/portfolio</p>
            <p className="hero-status-badge inline-flex items-center gap-2 rounded-full border border-line bg-wash px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.07em] text-ink-soft">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-success shadow-[0_0_10px_rgba(131,201,149,0.65)]" />
              Disponível para projetos
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-14 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:py-20">
            <Reveal className="hero-copy">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line-strong bg-accent-wash px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-accent-text">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Desenvolvedor Full-Stack
              </p>

              <h1 aria-label="Olá, eu sou Samuel" className="hero-title max-w-3xl text-[clamp(3.35rem,8vw,6.4rem)] font-semibold leading-[0.99] tracking-[-0.075em] text-ink">
                Olá, eu sou{" "}
                <span className="mt-1 block">Samuel<span className="text-accent-text">.</span></span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-[1.9] text-ink-soft sm:text-lg">
                Desenvolvo <strong className="font-semibold text-ink">aplicações, sistemas e ferramentas</strong> que
                transformam problemas reais em experiências digitais simples,
                rápidas e confiáveis.
              </p>

              <p className="mt-3 max-w-xl text-sm leading-[1.85] text-ink-mute">
                Do backend à interface: React, TypeScript, Java, Go e Node.js
                para construir produtos completos, da ideia ao deploy.
              </p>

              <div className="hero-actions mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  ref={hireButtonRef}
                  aria-label="Me contrate — vamos conversar"
                  onClick={handleHireClick}
                  className="btn-primary"
                >
                  Vamos conversar
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
                <a href="#projects" className="btn-quiet">
                  Explorar projetos
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>

              <div className="hero-socials mt-9 flex items-center gap-2.5">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-card text-ink-mute transition-all duration-200 hover:-translate-y-1 hover:border-line-strong hover:bg-accent-wash hover:text-accent-text"
                  >
                    <Icon size={17} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal variant="scale" className="w-full justify-self-center lg:justify-self-end">
              <div className="hero-visual mx-auto w-full max-w-[440px]">
                <div className="hero-photo-frame relative aspect-[4/4.7] overflow-hidden rounded-[1.65rem] border border-line-strong">
                  <img
                    src={profile}
                    alt="Retrato de Samuel"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="hero-photo h-full w-full"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.13em] text-accent-text">
                      Construindo em código
                    </p>
                    <p className="mt-1 text-xl font-semibold tracking-tight text-white">
                      Ideias em movimento.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {technologies.slice(0, 4).map((technology) => (
                        <span key={technology} className="hero-tech-chip">
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="absolute -left-4 top-8 hidden items-center gap-3 rounded-2xl border border-line-strong bg-card px-4 py-3 shadow-soft backdrop-blur-md sm:flex">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-wash text-accent-text">
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold text-ink">Full-Stack</span>
                    <span className="mt-0.5 block font-mono text-[0.58rem] uppercase tracking-[0.08em] text-ink-mute">Web · APIs · Automação</span>
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 border-t border-line sm:grid-cols-3">
            {[
              { label: "Base", value: "Brasil" },
              { label: "Experiência", value: "Desde 2023" },
              { label: "Atuação", value: "Full-Stack" },
            ].map(({ label, value }, index) => (
              <div
                key={label}
                className={`flex items-center justify-between gap-4 px-4 py-4 sm:px-6 ${index > 0 ? "border-t border-line sm:border-t-0 sm:border-l" : ""}`}
              >
                <span className="meta">{label}</span>
                <span className="text-sm font-medium text-ink">{value}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 border-t border-line px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <p className="meta">Stack principal</p>
              <p className="mt-1 text-sm text-ink-soft">Tecnologias que conectam produto e engenharia.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span key={technology} className="tag">{technology}</span>
              ))}
            </div>
            <a href="#services" className="hidden items-center gap-1.5 text-xs font-medium text-accent-text transition-colors hover:text-ink sm:inline-flex">
              O que eu faço <ArrowDown size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {isModalOpen && (
        <div
          className="contact-modal-backdrop fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-scrim px-4 py-4 backdrop-blur-sm animate-fade-in sm:items-center"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="hire-modal-title"
            aria-describedby="hire-modal-hint"
            ref={dialogRef}
            onClick={(event) => event.stopPropagation()}
            className="contact-modal-panel relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto overscroll-contain rounded-2xl border border-line-strong bg-card p-5 shadow-soft animate-scale-in sm:p-8"
          >
            <button
              type="button"
              ref={closeButtonRef}
              aria-label="Fechar"
              onClick={() => setIsModalOpen(false)}
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl text-ink-mute transition-colors hover:bg-wash hover:text-ink"
            >
              <X size={19} aria-hidden="true" />
            </button>

            <p className="eyebrow mb-3">Vamos tirar do papel</p>
            <h2 id="hire-modal-title" className="section-title mb-2 pr-9">
              Solicitar orçamento
            </h2>
            <p id="hire-modal-hint" className="mb-6 text-sm leading-relaxed text-ink-soft">
              Preencha os campos para abrir uma conversa com a mensagem pronta no WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="hire-name" className="mb-1.5 block text-sm font-medium text-ink-soft">
                  Seu nome
                </label>
                <input
                  id="hire-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                  placeholder="Ex: Maria Silva"
                  className="field"
                />
              </div>

              <div>
                <label htmlFor="hire-email" className="mb-1.5 block text-sm font-medium text-ink-soft">
                  Seu e-mail
                </label>
                <input
                  id="hire-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                  placeholder="Ex: maria@email.com"
                  className="field"
                />
              </div>

              <div>
                <label htmlFor="hire-message" className="mb-1.5 block text-sm font-medium text-ink-soft">
                  Sobre o projeto
                </label>
                <textarea
                  id="hire-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                  placeholder="Descreva brevemente o que você precisa..."
                  className="field resize-none"
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                <Send size={16} aria-hidden="true" />
                Enviar pelo WhatsApp
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      )}
    </PageTransition>
  );
};

export default HomePage;