import { Github } from "lucide-react";
import { LinkedinIcon, XIcon, InstagramIcon } from "../icons/SocialIcons";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 frame border-b border-line">
      <div className="flex flex-col items-center justify-between gap-5 px-4 py-6 sm:flex-row sm:px-6">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-accent/35 bg-accent-wash text-xs font-bold text-accent-text"
          >
            S
          </span>
          <span className="text-xs font-medium text-ink-mute">
            © {currentYear} Samuel. Todos os direitos reservados.
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {[
            { icon: Github, href: "https://github.com/Samuteg", label: "GitHub" },
            { icon: LinkedinIcon, href: "https://www.linkedin.com/in/samu-teg-b9002b385/", label: "LinkedIn" },
            { icon: XIcon, href: "https://x.com/Samuteg10", label: "X" },
            { icon: InstagramIcon, href: "https://www.instagram.com/samuteg10/", label: "Instagram" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-card text-ink-mute transition-all duration-200 hover:-translate-y-1 hover:border-accent/45 hover:text-accent-text"
            >
              <Icon size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;