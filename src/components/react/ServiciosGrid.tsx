/**
 * Cuadricula del apartado dinamico. Es un componente PRESENTACIONAL puro:
 * lo renderiza Astro como HTML estatico para el visitante, y lo reutiliza
 * ServiciosLive.tsx cuando el editor esta dentro de TinaCMS.
 */
export type Servicio = {
  title: string;
  summary?: string | null;
  image?: string | null;
  tag?: string | null;
  featured?: boolean | null;
  bullets?: ({ text?: string | null } | null)[] | null;
};

export default function ServiciosGrid({ items }: { items: Servicio[] }) {
  if (!items?.length) {
    return (
      <p className="rounded-box border border-dashed border-base-300 p-8 text-center">
        Aun no hay servicios. Agrega el primero desde <code>/admin</code>.
      </p>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <li
          key={item.title ?? i}
          className={`group rounded-box border bg-base-100 transition-shadow hover:shadow-md ${
            item.featured
              ? "sm:col-span-2 lg:col-span-2 border-primary/50 shadow-sm ring-1 ring-primary/20"
              : "border-base-300"
          }`}
        >
          <article className="flex h-full flex-col">
            {item.image && (
              <img
                src={item.image}
                alt=""
                loading="lazy"
                decoding="async"
                width={640}
                height={360}
                className="aspect-video w-full rounded-t-box object-cover"
              />
            )}

            <div className="flex flex-1 flex-col gap-3 p-5">
              {item.tag && <span className="eyebrow">{item.tag}</span>}

              <h3 className="text-xl font-semibold">{item.title}</h3>

              {item.summary && (
                <p className="text-sm opacity-75">{item.summary}</p>
              )}

              {!!item.bullets?.length && (
                <ul className="mt-auto space-y-1.5 pt-2 text-sm">
                  {item.bullets.filter(Boolean).map((b, j) => (
                    <li key={j} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1 shrink-0 rounded-full bg-primary"
                      />
                      <span className="opacity-80">{b?.text}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
