import { buildServiceQuoteUrl } from "../../lib/whatsapp";

/**
 * Cuadricula de Servicios de BAPOR.
 * Componente presentacional puro compartido entre Astro y TinaCMS.
 */
export type Servicio = {
  title: string;
  summary?: string | null;
  image?: string | null;
  imagePosition?: string | null;
  tag?: string | null;
  featured?: boolean | null;
  bullets?: ({ text?: string | null } | null)[] | null;
};

export default function ServiciosGrid({
  items,
  whatsapp,
}: {
  items: Servicio[];
  whatsapp?: string;
}) {
  if (!items?.length) {
    return (
      <p className="rounded-box border border-dashed border-base-300 p-8 text-center">
        Aún no hay servicios. Agrega el primero desde <code>/admin</code>.
      </p>
    );
  }

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <li
          key={item.title ?? i}
          data-reveal=""
          data-reveal-delay={String(Math.min((i % 3) + 1, 6))}
          className={`motion-card group overflow-hidden rounded-box border bg-base-100 shadow-xs ${
            item.featured
              ? `${i === 0 ? "sm:col-span-2 " : ""}lg:col-span-2 border-primary/45 shadow-sm ring-1 ring-primary/15`
              : "border-base-300"
          }`}
        >
          <article className="flex h-full flex-col">
            {item.image && (
              <div className="relative h-56 w-full overflow-hidden bg-base-200 sm:h-60">
                <img
                  src={item.image}
                  alt={`${item.title} — BAPOR Servicios Portátiles`}
                  loading="lazy"
                  decoding="async"
                  width={960}
                  height={600}
                  className={`motion-media h-full w-full object-cover ${
                    item.imagePosition ?? "object-center"
                  }`}
                />
                {item.tag && (
                  <span className="absolute top-3 left-3 rounded-full bg-base-100/92 px-3 py-1 text-[11px] font-bold tracking-wider text-primary uppercase shadow-sm backdrop-blur-sm">
                    {item.tag}
                  </span>
                )}
              </div>
            )}

            <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
              {!item.image && item.tag && <span className="eyebrow">{item.tag}</span>}

              <h3 className="text-xl font-bold leading-snug text-base-content">
                {item.title}
              </h3>

              {item.summary && (
                <p className="text-sm leading-relaxed text-base-content/75">
                  {item.summary}
                </p>
              )}

              {!!item.bullets?.length && (
                <ul className="mt-1 space-y-1.5 border-t border-base-300/80 pt-3 text-sm">
                  {item.bullets.filter(Boolean).map((b, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span className="text-base-content/85">{b?.text}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-auto pt-3">
                <a
                  href={buildServiceQuoteUrl(whatsapp, item.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Cotizar ${item.title} por WhatsApp`}
                  className="motion-link inline-flex min-h-10 items-center gap-1.5 py-1.5 text-xs font-bold tracking-wide text-primary uppercase transition-colors hover:text-accent"
                >
                  Cotizar este servicio
                  <span className="motion-arrow inline-block" aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
