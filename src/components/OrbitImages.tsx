import { useEffect, useRef, useState, type ReactNode } from "react";

type OrbitImage = {
  src?: string;
  alt?: string;
  icon?: ReactNode;
  angle: number; // degrees from top
};

const DEFAULT_IMAGES: OrbitImage[] = [
  { src: "/log-images/performance.webp", alt: "Performance", angle: 0 },
  { src: "/log-images/astro.webp", alt: "Astro", angle: 72 },
  { src: "/log-images/typescript.webp", alt: "TypeScript", angle: 144 },
  { src: "/log-images/react.webp", alt: "React", angle: 216 },
  { src: "/log-images/systems.webp", alt: "Systems", angle: 288 },
];

type OrbitImagesProps = {
  images?: OrbitImage[];
  center?: ReactNode;
  radius?: string;
  duration?: number;
  className?: string;
  paused?: boolean;
};

export default function OrbitImages({
  images = DEFAULT_IMAGES,
  center,
  radius = "clamp(150px, 20vw, 280px)",
  duration = 22,
  className = "",
  paused = false,
}: OrbitImagesProps) {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false,
  );
  const [hover, setHover] = useState(false);
  const orbitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const count = images.length;

  return (
    <div
      ref={orbitRef}
      className={`orbit-container ${className}`}
      style={
        {
          "--orbit-radius": radius,
          "--orbit-duration": `${duration}s`,
          "--orbit-count": count,
          "--orbit-paused": paused || hover || reduced ? "paused" : "running",
        } as React.CSSProperties
      }
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      tabIndex={0}
      role="img"
      aria-label="Órbita de tecnologias"
    >
      <div className="orbit-center" aria-hidden="true" />
      {center && (
        <div className="orbit-core" aria-hidden="true">
          {center}
        </div>
      )}
      {images.map((img, i) => {
        const step = 360 / count;
        const baseAngle = img.angle + i * 0;
        return (
          <div
            key={img.icon ? `icon-${i}` : `${img.src ?? "img"}-${i}`}
            className="orbit-item"
            style={
              {
                "--orbit-item-index": i,
                "--orbit-item-step": `${step}deg`,
                "--orbit-item-start": `${baseAngle}deg`,
              } as React.CSSProperties
            }
          >
            {img.icon ? (
              <span
                aria-hidden="true"
                className="orbit-icon flex items-center justify-center text-accent-text"
              >
                {img.icon}
              </span>
            ) : (
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="orbit-img"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}