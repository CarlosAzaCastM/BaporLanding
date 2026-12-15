/**
 * Componente estilo ReactBits: texto con barrido de brillo.
 * Se usa como isla (`client:load`) porque respeta prefers-reduced-motion en runtime.
 *
 * Para meter componentes reales de ReactBits:
 *   npx jsrepo add https://reactbits.dev/ts/tailwind/TextAnimations/BlurText
 * y guardalos en esta misma carpeta.
 */
import { useEffect, useState } from "react";

type Props = {
  text: string;
  speed?: number;
  className?: string;
};

export default function ShinyText({ text, speed = 4, className = "" }: Props) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (reduced) return <span className={className}>{text}</span>;

  return (
    <span
      className={`bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(110deg, var(--color-primary) 35%, var(--color-accent) 50%, var(--color-primary) 65%)",
        backgroundSize: "200% auto",
        animation: `shine ${speed}s linear infinite`,
      }}
    >
      {text}
    </span>
  );
}
