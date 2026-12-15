/**
 * Tarjeta con foco de luz sutil que sigue al cursor (optimizada:
 * escribe --x/--y directo sobre la capa de brillo sin recalcular hijos).
 */
import { useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export default function SpotlightCard({ children, className = "" }: Props) {
  const glowRef = useRef<HTMLDivElement>(null);

  const move = (e: React.MouseEvent<HTMLDivElement>) => {
    const glow = glowRef.current;
    if (!glow) return;
    const rect = e.currentTarget.getBoundingClientRect();
    glow.style.setProperty("--x", `${e.clientX - rect.left}px`);
    glow.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onMouseMove={move}
      className={`group relative overflow-hidden rounded-box border border-base-300 bg-base-100 p-6 ${className}`}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(280px circle at var(--x) var(--y), color-mix(in oklch, var(--color-primary) 11%, transparent), transparent 65%)",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
