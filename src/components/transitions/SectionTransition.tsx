import { useEffect, useState, type ReactNode } from "react";

type SectionTransitionProps = {
  children: ReactNode;
  skeleton?: ReactNode;
  className?: string;
};

export default function SectionTransition({
  children,
  skeleton,
  className = "",
}: SectionTransitionProps) {
  const [ready, setReady] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(true);

  useEffect(() => {
    let mounted = true;
    // skeleton visible until next frame so the browser paints it
    requestAnimationFrame(() => {
      if (!mounted) return;
      requestAnimationFrame(() => {
        if (!mounted) return;
        setShowSkeleton(false);
        setReady(true);
      });
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className={`section-transition relative ${className}`}>
      {showSkeleton && skeleton && (
        <div className="section-transition__skeleton opacity-100 transition-opacity duration-300">
          {skeleton}
        </div>
      )}
      <div
        className={`section-transition__content transition-opacity duration-300 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      >
        {children}
      </div>
    </div>
  );
}