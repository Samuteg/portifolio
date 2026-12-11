import { lazy, Suspense, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Skeleton from "./components/Skeleton";

const HomePage = lazy(() => import("./pages/HomePage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const SkillsPage = lazy(() => import("./pages/SkillsPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const DevLogsPage = lazy(() => import("./pages/DevLogsPage"));
const ExperiencesPage = lazy(() => import("./pages/ExperiencesPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const LogPostPage = lazy(() => import("./pages/LogPostPage"));
const CertificatesPage = lazy(() => import("./pages/CertificatesPage"));
const DevLogsArchivePage = lazy(() => import("./pages/DevLogsArchivePage"));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage"));

const PageLoader = () => (
  <div className="page-section min-h-screen flex flex-col items-center justify-center gap-6 px-4 sm:px-6">
    <Skeleton className="w-12 h-12 rounded-full" />
    <div className="w-48 h-3 rounded-full" />
    <div className="w-32 h-3 rounded-full" />
  </div>
);

const sections = [
  { id: "home", label: "Início", Component: HomePage },
  { id: "services", label: "Serviços", Component: ServicesPage },
  { id: "skills", label: "Skills", Component: SkillsPage },
  { id: "projects", label: "Projetos", Component: ProjectsPage },
  { id: "devlogs", label: "Dev Logs", Component: DevLogsPage },
  { id: "experiences", label: "Experiência", Component: ExperiencesPage },
  { id: "contact", label: "Contato", Component: ContactPage },
];

const LOG_ROUTE = /^\/log\/([\w-]+)\/?$/;
const PROJECT_ROUTE = /^\/projetos\/([\w-]+)\/?$/;

type Route =
  | { kind: "home" }
  | { kind: "log"; slug: string }
  | { kind: "certificates" }
  | { kind: "devlogs-archive" }
  | { kind: "projects" }
  | { kind: "project-detail"; slug: string };

const resolveRoute = (pathname: string): Route => {
  const logSlug = LOG_ROUTE.exec(pathname)?.[1];
  if (logSlug) return { kind: "log", slug: logSlug };

  const projectSlug = PROJECT_ROUTE.exec(pathname)?.[1];
  if (projectSlug) return { kind: "project-detail", slug: projectSlug };

  if (/^\/(certificados|certificates)\/?$/.test(pathname)) {
    return { kind: "certificates" };
  }
  if (/^\/(devlogs|dev-logs)\/?$/.test(pathname)) {
    return { kind: "devlogs-archive" };
  }
  if (/^\/projetos\/?$/.test(pathname)) return { kind: "projects" };

  return { kind: "home" };
};

export default function App() {
  const route = resolveRoute(window.location.pathname);
  const isStandalone = route.kind !== "home";

  // Cross-route anchors (e.g. /#contact from a standalone page) cannot scroll
  // on load because the home sections render lazily. Once the target section
  // mounts, scroll to it and move focus there, like the navbar does on click.
  useEffect(() => {
    if (route.kind !== "home") return;
    const id = window.location.hash.slice(1);
    if (!id) return;

    const scrollToTarget = () => {
      const target = document.getElementById(id);
      if (!target) return false;
      target.scrollIntoView?.();
      target.focus?.({ preventScroll: true });
      return true;
    };

    if (scrollToTarget()) return;

    const interval = window.setInterval(() => {
      if (scrollToTarget()) window.clearInterval(interval);
    }, 50);
    const timeout = window.setTimeout(() => window.clearInterval(interval), 10_000);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [route.kind]);

  return (
    <div className="min-h-screen bg-canvas text-ink relative overflow-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-accent focus:text-accent-ink focus:text-sm focus:font-medium"
      >
        Pular para o conteúdo
      </a>

      <Navbar pathPrefix={isStandalone ? "/" : ""} />

      <main id="main-content" tabIndex={-1} className="relative z-10 pt-20 focus:outline-none">
        {route.kind === "log" && (
          <Suspense fallback={<PageLoader />}>
            <LogPostPage slug={route.slug} />
          </Suspense>
        )}
        {route.kind === "certificates" && (
          <Suspense fallback={<PageLoader />}>
            <CertificatesPage />
          </Suspense>
        )}
        {route.kind === "devlogs-archive" && (
          <Suspense fallback={<PageLoader />}>
            <DevLogsArchivePage />
          </Suspense>
        )}
        {route.kind === "projects" && (
          <Suspense fallback={<PageLoader />}>
            <ProjectsPage asPage />
          </Suspense>
        )}
        {route.kind === "project-detail" && (
          <Suspense fallback={<PageLoader />}>
            <ProjectDetailPage slug={route.slug} />
          </Suspense>
        )}
        {route.kind === "home" &&
          sections.map(({ id, label, Component }) => (
            <section
              key={id}
              id={id}
              aria-label={label}
              tabIndex={-1}
              className="scroll-mt-20 focus:outline-none"
            >
              <Suspense fallback={<PageLoader />}>
                <Component />
              </Suspense>
            </section>
          ))}
      </main>

      <Footer />
    </div>
  );
}
