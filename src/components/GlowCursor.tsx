import { useEffect, useRef, useState } from "react";

export default function GlowCursor() {
  const [enabled] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches,
  );
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onReducedChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    reducedMq.addEventListener("change", onReducedChange);

    const tick = () => {
      rafRef.current = null;
      const t = targetRef.current;
      const c = currentRef.current;
      c.x += (t.x - c.x) * 0.18;
      c.y += (t.y - c.y) * 0.18;
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (dot) {
        dot.style.transform = `translate3d(${c.x - 4}px, ${c.y - 4}px, 0)`;
      }
      if (ring) {
        ring.style.transform = `translate3d(${c.x - 18}px, ${c.y - 18}px, 0)`;
      }
      if (Math.abs(t.x - c.x) > 0.4 || Math.abs(t.y - c.y) > 0.4) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      if (rafRef.current == null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    const onLeave = () => {
      dotRef.current?.style.setProperty("opacity", "0");
      ringRef.current?.style.setProperty("opacity", "0");
    };
    const onEnter = () => {
      dotRef.current?.style.setProperty("opacity", "1");
      ringRef.current?.style.setProperty("opacity", "1");
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerenter", onEnter);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerenter", onEnter);
      reducedMq.removeEventListener("change", onReducedChange);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [enabled]);

  if (!enabled || reduced) return null;

  return (
    <div className="glow-cursor-layer" aria-hidden="true">
      <div ref={dotRef} className="glow-dot" />
      <div ref={ringRef} className="glow-ring" />
    </div>
  );
}
