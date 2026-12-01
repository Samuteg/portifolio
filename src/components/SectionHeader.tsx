import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { useInView } from "../hooks/useInView";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description: string;
  action?: ReactNode;
};

const SectionHeader = ({ eyebrow, title, description, action }: SectionHeaderProps) => {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={\`transition-all duration-700 \${
        inView ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }\`}
    >
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-4 py-5 sm:px-6">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-7 w-1 rounded-full bg-accent" />
          <h2 className="section-title">{title}</h2>
        </div>
        {action ?? (
          eyebrow ? (
            <p className="eyebrow inline-flex items-center gap-1.5">
              <span aria-hidden="true">~/</span>
              {eyebrow}
              <ArrowUpRight size={11} aria-hidden="true" />
            </p>
          ) : null
        )}
      </header>
      <div className="border-b border-line px-4 py-4 sm:px-6">
        <p className="page-subtitle">{description}</p>
      </div>
    </div>
  );
};

export default SectionHeader;