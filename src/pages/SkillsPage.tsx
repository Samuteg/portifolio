import type { ReactNode } from "react";
import {
  ArrowUpRight,
  Braces,
  Bot,
  Code,
  Globe,
  MonitorSmartphone,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import BrandIcon, { type BrandIconName } from "../components/BrandIcon";
import PageTransition from "../components/PageTransition";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";

type SkillData = {
  brand?: BrandIconName;
  icon?: ReactNode;
  label: string;
  /** Concrete proof (project or dev log) instead of an invented level bar. */
  proof?: { label: string; href: string };
};

type StackCardProps = {
  title: string;
  icon: ReactNode;
  skills: SkillData[];
};

type MarqueeItem = {
  label: string;
  brand?: BrandIconName;
  icon?: LucideIcon;
};

const marqueeItems: MarqueeItem[] = [
  { label: "React", brand: "react" },
  { label: "React Native", brand: "react" },
  { label: "Next.js", brand: "nextdotjs" },
  { label: "TypeScript", brand: "typescript" },
  { label: "Node.js", brand: "nodedotjs" },
  { label: "Express", brand: "express" },
  { label: "Spring Boot", brand: "springboot" },
  { label: "Fastify", brand: "fastify" },
  { label: "Java", brand: "openjdk" },
  { label: "Go", brand: "go" },
  { label: "Python", brand: "python" },
  { label: "Astro", brand: "astro" },
  { label: "Tailwind CSS", brand: "tailwindcss" },
  { label: "MongoDB", brand: "mongodb" },
  { label: "SQLite", brand: "sqlite" },
  { label: "Docker", brand: "docker" },
  { label: "Linux", brand: "linux" },
  { label: "Git", brand: "git" },
  { label: "GitHub Actions", brand: "githubactions" },
  { label: "APIs REST", icon: Braces },
  { label: "Deploy", brand: "vercel" },
];

const MarqueeEntry = ({ label, brand, icon: Icon }: MarqueeItem) => (
  <span className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-card px-3 py-2 text-xs font-medium text-ink-soft">
    {brand ? (
      <BrandIcon name={brand} size={16} />
    ) : Icon ? (
      <Icon size={15} aria-hidden="true" className="shrink-0 text-ink-mute" />
    ) : null}
    {label}
  </span>
);

const MarqueeGroup = ({ hidden = false }: { hidden?: boolean }) => (
  <div className="marquee-group py-3" aria-hidden={hidden || undefined}>
    {marqueeItems.map((item) => (
      <MarqueeEntry key={item.label} {...item} />
    ))}
  </div>
);

const Marquee = () => (
  <div className="marquee border-b border-line" aria-label="Tecnologias que utilizo">
    <MarqueeGroup />
    <MarqueeGroup hidden />
  </div>
);

const SkillItem = ({ brand, icon, label, proof }: SkillData) => (
  <li className="flex min-w-0 items-center gap-3 border-b border-line py-3 last:border-b-0">
    <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center">
      {brand ? (
        <BrandIcon name={brand} size={19} />
      ) : (
        icon ?? <Code size={17} className="text-ink-mute" />
      )}
    </span>
    <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink">
      {label}
    </span>
    {proof && (
      <a
        href={proof.href}
        aria-label={`${label}: ${proof.label}`}
        className="group inline-flex min-h-[44px] shrink-0 items-center gap-1 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-ink-mute transition-colors hover:text-accent-text"
      >
        <span className="hidden sm:inline">{proof.label}</span>
        <ArrowUpRight
          size={12}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </a>
    )}
  </li>
);

const StackCard = ({ title, icon, skills }: StackCardProps) => (
  <Reveal className="h-full min-w-0 border-b border-line lg:border-b-0 lg:border-r lg:last:border-r-0">
    <div className="flex items-center gap-3 border-b border-line px-4 py-4 sm:px-6">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent-wash text-accent-text">
        {icon}
      </span>
      <h3 className="text-sm font-semibold tracking-wide text-ink">{title}</h3>
    </div>
    <ul className="px-4 py-2 sm:px-6">
      {skills.map((skill) => (
        <SkillItem key={skill.label} {...skill} />
      ))}
    </ul>
  </Reveal>
);

const focusAreas = [
  {
    title: "Frontend",
    description: "Interfaces rápidas, acessíveis e responsivas.",
    brands: ["react", "nextdotjs", "astro", "typescript"] as BrandIconName[],
  },
  {
    title: "Backend",
    description: "APIs, regras de negócio e persistência.",
    brands: ["openjdk", "go", "nodedotjs", "python"] as BrandIconName[],
  },
  {
    title: "Ferramentas",
    description: "Ambientes, automação e entrega de software.",
    brands: ["docker", "git", "linux", "githubactions"] as BrandIconName[],
  },
];

export default function SkillsPage() {
  return (
    <PageTransition>
      <section className="page-section">
        <div className="frame border-b border-line">
          <SectionHeader
            eyebrow="minhas competências"
            title="Skills"
            description="Tecnologias e ferramentas que utilizo para construir aplicações modernas, escaláveis e de alta performance."
          />

          <Marquee />

          <div className="grid grid-cols-1 border-b border-line lg:grid-cols-3">
            <StackCard
              title="Frontend"
              icon={<Globe size={17} aria-hidden="true" />}
              skills={[
                { brand: "html5", label: "HTML5" },
                { brand: "tailwindcss", label: "CSS3 / Tailwind" },
                { brand: "javascript", label: "JavaScript" },
                {
                  brand: "react",
                  label: "React",
                  proof: { label: "projeto", href: "/projetos/tasknest" },
                },
                { brand: "react", label: "React Native" },
                { brand: "nextdotjs", label: "Next.js" },
                {
                  brand: "astro",
                  label: "Astro",
                  proof: { label: "projeto", href: "/projetos/samutegdev" },
                },
                {
                  brand: "typescript",
                  label: "TypeScript",
                  proof: {
                    label: "dev log",
                    href: "/log/task-nest-refatorando-um-saa-s-de-gestao-de-tarefas-com-type-safety-de-ponta-a-ponta",
                  },
                },
                { icon: <MonitorSmartphone size={18} />, label: "Responsive Design" },
              ]}
            />

            <StackCard
              title="Backend"
              icon={<Server size={17} aria-hidden="true" />}
              skills={[
                {
                  brand: "nodedotjs",
                  label: "Node.js",
                  proof: { label: "certificado", href: "/certificados" },
                },
                { brand: "fastify", label: "Fastify" },
                {
                  brand: "express",
                  label: "Express",
                  proof: { label: "projeto", href: "/projetos/tasknest" },
                },
                {
                  brand: "springboot",
                  label: "Spring Boot",
                  proof: { label: "certificado", href: "/certificados" },
                },
                {
                  brand: "go",
                  label: "Golang",
                  proof: { label: "projeto", href: "/projetos/devbox-cli" },
                },
                {
                  brand: "openjdk",
                  label: "Java",
                  proof: { label: "certificado", href: "/certificados" },
                },
                { brand: "python", label: "Python" },
                { icon: <Braces size={18} />, label: "REST APIs" },
                { brand: "mongodb", label: "MongoDB" },
                { brand: "sqlite", label: "SQLite" },
              ]}
            />

            <StackCard
              title="DevOps & Tools"
              icon={<Wrench size={17} aria-hidden="true" />}
              skills={[
                {
                  brand: "docker",
                  label: "Docker",
                  proof: {
                    label: "dev log",
                    href: "/log/docker-nos-meus-projetos-atuais",
                  },
                },
                {
                  brand: "linux",
                  label: "Linux",
                  proof: {
                    label: "dev log",
                    href: "/log/da-migracao-do-arch-linux-para-o-void-linux",
                  },
                },
                { brand: "git", label: "Git & GitHub" },
                { brand: "githubactions", label: "CI / CD" },
                {
                  brand: "vercel",
                  label: "Deployment",
                  proof: {
                    label: "dev log",
                    href: "/log/deploy-em-producao-a-batalha-vercel-vs-railway-e-por-que-tudo-deu-errado",
                  },
                },
                { icon: <Bot size={18} />, label: "Automação" },
              ]}
            />
          </div>

          <Reveal className="px-4 py-8 sm:px-6 sm:py-10">
            <div className="mb-5">
              <p className="eyebrow mb-2">onde aplico a stack</p>
              <h3 className="section-title">Ferramentas em contexto</h3>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {focusAreas.map((area) => (
                <div
                  key={area.title}
                  className="min-w-0 rounded-2xl border border-line bg-card px-4 py-5 sm:px-5"
                >
                  <p className="text-sm font-semibold text-ink">{area.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-mute">
                    {area.description}
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    {area.brands.map((brand) => (
                      <BrandIcon key={brand} name={brand} size={21} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
