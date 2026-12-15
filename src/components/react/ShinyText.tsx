/**
 * Texto destacado con sutil barrido de color corporativo BAPOR.
 * Respeta prefers-reduced-motion en runtime.
 */
import { useEffect, useState } from "react";

type Props = {
  text: string;
  speed?: number;
  className?: string;
};

export default function ShinyText({ text, speed = 6, className = "" }: Props) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (reduced) return <span className={`text-primary ${className}`}>{text}</span>;

  return (
    <span
      className={`bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(110deg, var(--color-primary) 28%, var(--color-accent) 50%, var(--color-primary) 72%)",
        backgroundSize: "200% auto",
        animation: `shine ${speed}s linear infinite`,
      }}
    >
      {text}
    </span>
  );
}
