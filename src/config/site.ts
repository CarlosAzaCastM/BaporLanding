/**
 * Configuracion tecnica del sitio (no editable desde el CMS a proposito:
 * son datos de infraestructura, no de contenido).
 */
export const SITE = {
  url: "https://tudominio.com",
  locale: "es-MX",
  defaultTitle: "Nombre del producto",
  titleTemplate: "%s | Nombre del producto",
  defaultDescription:
    "Plantilla base de landing page con Astro, Tailwind CSS, daisyUI, React y TinaCMS.",
  defaultOgImage: "/images/og-default.jpg",
  twitter: "@tuusuario",
} as const;
