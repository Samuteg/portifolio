import { useState, useEffect, useRef } from "react";
import { track } from "@vercel/analytics/react";
import { ArrowRight, Github, X, Send } from "lucide-react";
import { LinkedinIcon, XIcon, InstagramIcon } from "../icons/SocialIcons";
import PageTransition from "../components/PageTransition";
import Reveal from "../components/Reveal";
import OrbitImages from "../components/OrbitImages";
import profile from "../assets/profile.webp";

const socials = [
  { icon: LinkedinIcon, href: "https://www.linkedin.com/in/samu-teg-b9002b385/", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/Samuteg", label: "GitHub" },
  { icon: XIcon, href: "https://x.com/Samuteg10", label: "X/Twitter" },
  { icon: InstagramIcon, href: "https://www.instagram.com/samuteg10/", label: "Instagram" },
];

const WHATSAPP_NUMBER = "551158491828";

const techIcons = [
  {
    name: "React",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#61DAFB" strokeWidth="1.5" aria-hidden="true">
        <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(-18 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(18 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(72 12 12)" />
        <circle cx="12" cy="12" r="1.7" fill="#61DAFB" />
      </svg>
    ),
  },
  {
    name: "Java",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#F89820" strokeWidth="1.5" aria-hidden="true">
        <path d="M4 10h13v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" />
        <path d="M4 10a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v2" />
        <path d="M17 6v2" strokeLinecap="round" />
        <path d="M21 10c0 2.5-2.5 3.5-4.5 3.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Go",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#00ACD7" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 2 21.5 7.5 21.5 16.5 12 22 2.5 16.5 2.5 7.5Z" strokeLinejoin="round" />
        <path d="M12 7v10" strokeLinecap="round" />
        <path d="M8 12h7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#5FA55A" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 2 21.5 7.5 21.5 16.5 12 22 2.5 16.5 2.5 7.5Z" strokeLinejoin="round" />
        <path d="M12 7v10" strokeLinecap="round" />
        <path d="M8 12h7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Astro",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#FF5C00" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 2 14.5 7.2 20 8.6l-4 3.9 1.2 5.5L12 16.3 6.8 18l1.2-5.5-4-3.9 5.5-1.4Z" strokeLinejoin="round" />
      </svg>
    ),
  },
];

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
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsModalOpen(false);
        return;
      }
      if (e.key !== "Tab" || !dialog) return;
      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !dialog.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !dialog.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      trigger?.focus();
    };
  }, [isModalOpen]);

  const handleHireClick = (e: React.MouseEvent) => {
    e.preventDefault();
    track("click_contact");
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Olá, Samuel! Meu nome é ${formData.name} (${formData.email}).\n\nMensagem: ${formData.message}`;
    const encodedText = encodeURIComponent(text);
    track("submit_contact_form");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`, "_blank");
    setIsModalOpen(false);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <PageTransition>
      <section className="page-section">
        <div className="frame border-b border-line flex flex-col min-h-[calc(100vh-4rem)]">
          <div className="flex items-center justify-between gap-4 border-b border-line px-4 sm:px-6 py-2.5">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.08em] text-ink-mute">
              ~/home
            </p>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-wash px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-ink-soft">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-success" />
              Disponível para projetos
            </p>
          </div>

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-10 lg:gap-14 px-4 sm:px-6 py-12 lg:py-16">
            <Reveal>
              <p className="font-mono text-xs text-accent-text tracking-wide mb-6">
                ~/full-stack developer
              </p>

              <h1 className="font-display text-[clamp(3rem,7vw,5.25rem)] font-medium leading-[1.02] tracking-[-0.02em] text-ink mb-6">
                Olá, eu sou{" "}
                <span className="italic block">Samuel</span>
              </h1>

              <p className="text-ink-soft text-[0.95rem] leading-relaxed max-w-lg mb-8">
                Construindo aplicações, sistemas e ferramentas que resolvem
                problemas reais. React, Java, Go e Node.js em uma stack única,
                conectando interfaces modernas, lógica de negócio e automação.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-9">
                <button
                  type="button"
                  ref={hireButtonRef}
                  onClick={handleHireClick}
                  className="btn-primary"
                >
                  Contratar Samuel
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <a
                  href="/projects"
                  className="btn-quiet"
                >
                  <ArrowRight size={16} aria-hidden="true" />
                  Ver projetos ↗
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-ink-mute border border-line hover:text-ink hover:border-line-strong hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal variant="scale" className="max-w-md w-full justify-self-center lg:justify-self-end">
              <OrbitImages
                images={techIcons.map((t) => ({
                  icon: t.svg,
                  angle: t.name === "React" ? 0 : t.name === "Java" ? 72 : t.name === "Go" ? 144 : t.name === "Node.js" ? 216 : 288,
                }))}
                center={
                  <img
                    src={profile}
                    alt="Samuel"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                }
                radius="clamp(170px, 20vw, 260px)"
                duration={20}
              />
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-line">
            {[
              { label: "Base", value: "Brasil" },
              { label: "Experiência", value: "Desde 2023" },
              { label: "Foco", value: "Full-stack" },
            ].map(({ label, value }, i) => (
              <div
                key={label}
                className={`flex items-baseline justify-between gap-4 px-4 sm:px-6 py-3.5 ${
                  i > 0 ? "border-t sm:border-t-0 sm:border-l border-line" : ""
                } ${i === 1 ? "sm:border-x border-line" : ""}`}
              >
                <span className="meta">{label}</span>
                <span className="text-[0.8rem] font-medium text-ink">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-scrim animate-fade-in"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Solicitar orçamento"
            aria-describedby="hire-modal-hint"
            ref={dialogRef}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg p-8 rounded-xl bg-card border border-line-strong animate-scale-in"
          >
            <button
              type="button"
              ref={closeButtonRef}
              aria-label="Fechar"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 w-11 h-11 flex items-center justify-center text-ink-mute hover:text-ink rounded-lg transition-colors"
            >
              <X size={20} />
            </button>

            <h2 className="section-title mb-2">
              Solicitar Orçamento
            </h2>
            <p id="hire-modal-hint" className="text-ink-soft text-sm mb-6">
              Preencha os campos abaixo para iniciar uma conversa diretamente no WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="hire-name" className="block text-[0.8125rem] font-medium text-ink-soft mb-1.5">
                  Seu nome
                </label>
                <input
                  id="hire-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Maria Silva"
                  className="field"
                />
              </div>

              <div>
                <label htmlFor="hire-email" className="block text-[0.8125rem] font-medium text-ink-soft mb-1.5">
                  Seu e-mail
                </label>
                <input
                  id="hire-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Ex: maria@email.com"
                  className="field"
                />
              </div>

              <div>
                <label htmlFor="hire-message" className="block text-[0.8125rem] font-medium text-ink-soft mb-1.5">
                  Mensagem ou detalhes do projeto
                </label>
                <textarea
                  id="hire-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Descreva brevemente o que você precisa..."
                  className="field resize-none"
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                <Send size={16} aria-hidden="true" />
                Enviar pelo WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}
    </PageTransition>
  );
};

export default HomePage;
