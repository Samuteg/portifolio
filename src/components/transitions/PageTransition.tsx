import type { ReactNode } from "react";

type Mode = "trail" | "crossfade" | "slide";

type PageTransitionProps = {
  children: ReactNode;
  className?: string;
  mode?: Mode;
};

export default function PageTransition({
  children,
  className = "",
  mode = "trail",
}: PageTransitionProps) {
  const base =
    "page-transition w-full transition-opacity duration-500 ease-out";

  const modes: Record<Mode, string> = {
    trail: "page-transition--trail animate-fade-up",
    crossfade: "page-transition--crossfade animate-fade-in",
    slide: "page-transition--slide animate-slide-in",
  };

  return (
    <div className={`${base} ${modes[mode]} ${className}`}>{children}</div>
  );
}