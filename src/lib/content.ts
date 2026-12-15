/**
 * ============================================================================
 *  Capa de acceso a contenido
 * ============================================================================
 *  Todo el contenido se pide aqui y en un solo lugar. Cada funcion intenta
 *  primero el cliente generado por Tina (`tina/__generated__/client`) y, si
 *  todavia no existe (por ejemplo la primera vez que clonas el repo y corres
 *  `astro dev` sin `tinacms dev`), cae a los archivos locales.
 *
 *  Asi la plantilla nunca se rompe, y en cuanto corres `npm run dev` el
 *  contenido pasa a venir de Tina con soporte de edicion visual.
 * ============================================================================
 */

import siteLocal from "../content/site/site.json";
import contactoLocal from "../content/contacto/contacto.json";
import testimoniosLocal from "../content/testimonios/testimonios.json";

/** Props que necesita `useTina` en las islas de React para editar en vivo. */
export type TinaProps = {
  query: string;
  variables: Record<string, unknown>;
  data: unknown;
} | null;

export type Loaded<T> = { data: T; tina: TinaProps };

/* -------------------------------------------------------------------------- */
/*  Cliente de Tina (opcional)                                                 */
/* -------------------------------------------------------------------------- */

// `import.meta.glob` devuelve {} si el archivo no existe: no rompe el build.
const generatedClient = import.meta.glob("../../tina/__generated__/client.ts");

async function getTinaClient(): Promise<any | null> {
  const key = Object.keys(generatedClient)[0];
  if (!key) return null;
  try {
    const mod: any = await generatedClient[key]();
    return mod.client ?? mod.default ?? null;
  } catch {
    return null;
  }
}

function toTinaProps(res: any): TinaProps {
  if (!res?.query) return null;
  return { query: res.query, variables: res.variables, data: res.data };
}

/* -------------------------------------------------------------------------- */
/*  Ajustes generales                                                          */
/* -------------------------------------------------------------------------- */

export async function getSite(): Promise<Loaded<typeof siteLocal>> {
  const client = await getTinaClient();
  if (client) {
    try {
      const res = await client.queries.site({ relativePath: "site.json" });
      return { data: res.data.site, tina: toTinaProps(res) };
    } catch (e) {
      console.warn(
        "[tina] site.json no se pudo leer desde Tina, uso el archivo local.",
      );
    }
  }
  return { data: siteLocal, tina: null };
}

/* -------------------------------------------------------------------------- */
/*  Contacto                                                                   */
/* -------------------------------------------------------------------------- */

export async function getContacto(): Promise<Loaded<typeof contactoLocal>> {
  const client = await getTinaClient();
  if (client) {
    try {
      const res = await client.queries.contacto({
        relativePath: "contacto.json",
      });
      return { data: res.data.contacto, tina: toTinaProps(res) };
    } catch {
      console.warn(
        "[tina] contacto.json no se pudo leer desde Tina, uso el archivo local.",
      );
    }
  }
  return { data: contactoLocal, tina: null };
}

/* -------------------------------------------------------------------------- */
/*  Testimonios                                                                */
/* -------------------------------------------------------------------------- */

export async function getTestimonios(): Promise<
  Loaded<typeof testimoniosLocal>
> {
  const client = await getTinaClient();
  if (client) {
    try {
      const res = await client.queries.testimonios({
        relativePath: "testimonios.json",
      });
      return { data: res.data.testimonios, tina: toTinaProps(res) };
    } catch {
      console.warn(
        "[tina] testimonios.json no se pudo leer desde Tina, uso el archivo local.",
      );
    }
  }
  return { data: testimoniosLocal, tina: null };
}

/* -------------------------------------------------------------------------- */
/*  Servicios (apartado dinamico: el editor agrega y elimina items)            */
/* -------------------------------------------------------------------------- */

export type Servicio = {
  title: string;
  summary?: string;
  image?: string;
  tag?: string;
  order?: number;
  featured?: boolean;
  bullets?: { text?: string }[];
};

const serviciosLocal = import.meta.glob<{ frontmatter: Servicio }>(
  "../content/servicios/*.md",
  { eager: true },
);

export async function getServicios(): Promise<Loaded<Servicio[]>> {
  const client = await getTinaClient();
  if (client) {
    try {
      const res = await client.queries.servicioConnection();
      const items: Servicio[] = (res.data.servicioConnection.edges ?? [])
        .map((edge: any) => edge.node as Servicio)
        .sort((a: Servicio, b: Servicio) => (a.order ?? 99) - (b.order ?? 99));
      return { data: items, tina: toTinaProps(res) };
    } catch {
      console.warn(
        "[tina] servicios no se pudieron leer desde Tina, uso los archivos locales.",
      );
    }
  }

  const items = Object.values(serviciosLocal)
    .map((mod) => mod.frontmatter)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  return { data: items, tina: null };
}
