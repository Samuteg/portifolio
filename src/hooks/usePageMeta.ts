import { useEffect } from "react";

const BASE_TITLE = "Samuel | Desenvolvedor Full-Stack";
const BASE_DESCRIPTION =
  "Samuel — Desenvolvedor Full-Stack. Portfólio com projetos, habilidades e serviços de desenvolvimento web, automação e design.";

/** Sets document title and meta description for standalone routes. */
export const usePageMeta = (title: string, description: string) => {
  useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    meta?.setAttribute("content", description);
    return () => {
      document.title = BASE_TITLE;
      meta?.setAttribute("content", BASE_DESCRIPTION);
    };
  }, [title, description]);
};
