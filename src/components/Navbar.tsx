import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { id: "home", label: "Home" },
  { id: "services", label: "Serviços" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projetos" },
  { id: "devlogs", label: "Dev Logs" },
  { id: "experiences", label: "Experiência" },
  { id: "contact", label: "Contato" },
];

type NavbarProps = {
  pathPrefix?: string;
};

const Navbar = ({ pathPrefix = "" }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleScrollSpy = () => {
      const scrollPos = window.scrollY + 140;
      let current = navLinks[0].id;

      for (const link of navLinks) {
        const element = document.getElementById(link.id);
        if (element && element.offsetTop <= scrollPos) current = link.id;
      }

      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, []);

  const isActive = (id: string) => activeSection === id;
  const onCertificates =
    typeof window !== "undefined" &&
    /^\/(certificados|certificates)\/?$/.test(window.location.pathname);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);
    document.getElementById(id)?.focus({ preventScroll: true });
  };

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled || mobileOpen
          ? "nav-glass"
          : "border-b border-transparent bg-canvas backdrop-blur-md"
      }`}
    >
      <div className="frame !border-x-0 px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <a
            href={pathPrefix ? "/" : "#home"}
            onClick={() => handleNavClick("home")}
            className="flex min-h-[44px] items-center gap-2.5"
            aria-label="Samuel — início"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-line-strong bg-accent-wash text-sm font-bold text-accent-text"
            >
              S
            </span>
            <span className="text-[0.95rem] font-semibold tracking-tight text-ink">
              Samuel<span className="text-accent-text">.</span>
            </span>
          </a>

          <nav className="hidden items-center gap-4 lg:flex" aria-label="Navegação principal">
            {navLinks.map(({ id, label }) => (
              <a
                key={id}
                href={`${pathPrefix}#${id}`}
                onClick={() => handleNavClick(id)}
                aria-current={isActive(id) ? "page" : undefined}
                className={`relative flex min-h-[44px] items-center text-[0.7rem] font-medium tracking-wide transition-colors duration-200 after:absolute after:bottom-1 after:left-0 after:h-[2px] after:rounded-full after:bg-accent after:transition-all after:duration-200 ${
                  isActive(id)
                    ? "text-accent-text after:w-full"
                    : "text-ink-mute after:w-0 hover:text-ink hover:after:w-full"
                }`}
              >
                {label}
              </a>
            ))}
            <a
              href="/certificados"
              aria-current={onCertificates ? "page" : undefined}
              className={`relative flex min-h-[44px] items-center text-[0.7rem] font-medium tracking-wide transition-colors duration-200 after:absolute after:bottom-1 after:left-0 after:h-[2px] after:rounded-full after:bg-accent after:transition-all after:duration-200 ${
                onCertificates
                  ? "text-accent-text after:w-full"
                  : "text-ink-mute after:w-0 hover:text-ink hover:after:w-full"
              }`}
            >
              Certificados
            </a>
          </nav>

          <a
            href={`${pathPrefix}#contact`}
            onClick={() => handleNavClick("contact")}
            className="hidden min-h-[44px] items-center gap-2 rounded-xl border border-line-strong bg-accent-wash px-4 text-xs font-semibold text-accent-text transition-all duration-200 hover:border-accent hover:bg-accent hover:text-white lg:inline-flex"
          >
            Vamos conversar
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-card text-ink transition-colors hover:border-line-strong hover:text-accent-text lg:hidden"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <div
        className={`mobile-nav-container overflow-hidden transition-all duration-300 lg:hidden ${
          mobileOpen ? "visible opacity-100" : "invisible max-h-0 opacity-0"
        }`}
      >
        <nav id="mobile-nav" className="mobile-nav-panel sheet-glass flex flex-col overflow-y-auto overscroll-contain px-4 py-3" aria-label="Navegação móvel">
          {navLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`${pathPrefix}#${id}`}
              onClick={() => handleNavClick(id)}
              aria-current={isActive(id) ? "page" : undefined}
              className={`flex min-h-[46px] items-center justify-between border-b border-line text-sm font-medium transition-colors last:border-b-0 ${
                isActive(id) ? "text-accent-text" : "text-ink-soft hover:text-ink"
              }`}
            >
              <span>{label}</span>
              <span aria-hidden="true" className="font-mono text-[0.62rem] text-ink-mute">
                {isActive(id) ? "//" : "↗"}
              </span>
            </a>
          ))}
          <a
            href="/certificados"
            aria-current={onCertificates ? "page" : undefined}
            className={`flex min-h-[46px] items-center justify-between border-b border-line text-sm font-medium transition-colors ${
              onCertificates ? "text-accent-text" : "text-ink-soft hover:text-ink"
            }`}
          >
            <span>Certificados</span>
            <span aria-hidden="true" className="font-mono text-[0.62rem] text-ink-mute">
              {onCertificates ? "//" : "↗"}
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;