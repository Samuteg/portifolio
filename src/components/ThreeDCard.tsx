import {
  type ReactNode,
  useRef,
  useState,
  type CSSProperties,
} from "react";

type ThreeDCardProps = {
  children: ReactNode;
  className?: string;
  maxTilt?: number; // degrees
  scaleOnHover?: number;
  glare?: boolean;
};

export default function ThreeDCard({
  children,
  className = "",
  maxTilt = 6,
  scaleOnHover = 1.015,
  glare = true,
}: ThreeDCardProps) {
  const reduced =
    typeof window !== "undefined" &&
    (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(hover: none), (pointer: coarse)").matches);
  const [hover, setHover] = useState(false);
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 2;
    const rx = (py - 0.5) * 2;
    if (rafRef.current != null) return; // coalesce
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      setRot({ x: -rx * maxTilt, y: ry * maxTilt });
      setGlarePos({ x: px * 100, y: py * 100 });
    });
  };

  const reset = () => {
    setRot({ x: 0, y: 0 });
    setGlarePos({ x: 50, y: 50 });
  };

  const transform = `perspective(800px) rotateX(${rot.x}deg) rotateY(${rot.y}deg) ${hover ? `scale(${scaleOnHover})` : "scale(1)"}`;

  const style: CSSProperties = {
    transform,
    transition: "transform 180ms ease-out",
    willChange: hover ? "transform" : "auto",
  };

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={cardRef}
      className={`tilt-card ${className}`}
      style={style}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        reset();
      }}
      onMouseMove={handleMove}
    >
      {children}
      {glare && hover && (
        <div
          className="tilt-glare"
          style={{
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(183,75,75,0.18), transparent 55%)`,
          }}
        />
      )}
    </div>
  );
}