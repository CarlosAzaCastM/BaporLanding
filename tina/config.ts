import { defineConfig } from "tinacms";

/**
 * ============================================================================
 *  TinaCMS — esquema del sitio BAPOR Servicios Portátiles
 * ============================================================================
 */

const branch =
  process.env.TINA_BRANCH ||
  process.env.CF_PAGES_BRANCH ||
  "main";

export default defineConfig({
  branch,
  clientId: process.env.PUBLIC_TINA_CLIENT_ID!,
  token: process.env.TINA_TOKEN!,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },

  media: {
    tina: {
      mediaRoot: "images",
      publicFolder: "public",
    },
  },

  schema: {
    collections: [
      /* ------------------------------------------------------------------ *
       *  1. AJUSTES GENERALES (singleton) -> src/content/site/site.json
       * ------------------------------------------------------------------ */
      {
        name: "site",
        label: "Ajustes del sitio",
        path: "src/content/site",
        format: "json",
        ui: {
          allowedActions: { create: false, delete: false },
        },
        fields: [
          {
            type: "object",
            name: "brand",
            label: "Marca",
            fields: [
              { type: "string", name: "name", label: "Nombre" },
              { type: "image", name: "logo", label: "Logo" },
              { type: "string", name: "tagline", label: "Lema institucional" },
            ],
          },
          {
            type: "object",
            name: "nav",
            label: "Enlaces del menú",
            list: true,
            ui: {
              itemProps: (item) => ({ label: item?.label ?? "Enlace" }),
            },
            fields: [
              { type: "string", name: "label", label: "Texto", required: true },
              {
                type: "string",
                name: "href",
                label: "Destino (#sección o URL)",
                required: true,
              },
            ],
          },
          {
            type: "object",
            name: "cta",
            label: "Botón principal del navbar",
            fields: [
              { type: "string", name: "label", label: "Texto" },
              { type: "string", name: "href", label: "Destino" },
            ],
          },
          {
            type: "object",
            name: "hero",
            label: "Portada (Hero)",
            fields: [
              { type: "string", name: "eyebrow", label: "Etiqueta superior" },
              { type: "string", name: "titleLead", label: "Título — primera parte" },
              { type: "string", name: "titleHighlight", label: "Título — parte destacada" },
              {
                type: "string",
                name: "subtitle",
                label: "Subtítulo",
                ui: { component: "textarea" },
              },
              { type: "string", name: "primaryLabel", label: "Botón principal — texto" },
              { type: "string", name: "primaryHref", label: "Botón principal — destino" },
              { type: "string", name: "secondaryLabel", label: "Botón secundario — texto" },
              { type: "string", name: "secondaryHref", label: "Botón secundario — destino" },
              { type: "image", name: "image", label: "Fotografía principal" },
              { type: "string", name: "imageAlt", label: "Texto alternativo (ALT)" },
              {
                type: "object",
                name: "stats",
                label: "Indicadores",
                list: true,
                ui: {
                  itemProps: (item) => ({ label: item?.label ?? "Indicador" }),
                },
                fields: [
                  { type: "number", name: "value", label: "Valor" },
                  { type: "string", name: "suffix", label: "Sufijo (+, L, %...)" },
                  { type: "string", name: "label", label: "Descripción" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "features",
            label: "Nosotros (Identidad institucional)",
            fields: [
              { type: "string", name: "eyebrow", label: "Etiqueta superior" },
              { type: "string", name: "title", label: "Título de sección" },
              {
                type: "string",
                name: "subtitle",
                label: "Bajada",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "items",
                label: "Pilares institucionales",
                list: true,
                ui: {
                  itemProps: (item) => ({ label: item?.title ?? "Pilar" }),
                },
                fields: [
                  {
                    type: "string",
                    name: "icon",
                    label: "Icono",
                    options: [
                      "lucide:briefcase",
                      "lucide:target",
                      "lucide:award",
                      "lucide:shield-check",
                      "lucide:check-circle-2",
                      "lucide:users",
                      "lucide:heart",
                      "lucide:trending-up",
                      "lucide:globe",
                    ],
                  },
                  { type: "string", name: "title", label: "Título" },
                  {
                    type: "string",
                    name: "description",
                    label: "Descripción",
                    ui: { component: "textarea" },
                  },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "footer",
            label: "Pie de página",
            fields: [
              {
                type: "string",
                name: "description",
                label: "Texto de cierre",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "legal",
                label: "Enlaces de navegación",
                list: true,
                ui: {
                  itemProps: (item) => ({ label: item?.label ?? "Enlace" }),
                },
                fields: [
                  { type: "string", name: "label", label: "Texto" },
                  { type: "string", name: "href", label: "Destino" },
                ],
              },
              {
                type: "object",
                name: "social",
                label: "Canales y redes",
                list: true,
                ui: {
                  itemProps: (item) => ({ label: item?.network ?? "Canal" }),
                },
                fields: [
                  { type: "string", name: "network", label: "Nombre del canal" },
                  { type: "string", name: "href", label: "URL" },
                ],
              },
              { type: "string", name: "copyright", label: "Aviso de copyright" },
            ],
          },
          {
            type: "object",
            name: "seo",
            label: "SEO por defecto",
            fields: [
              { type: "string", name: "title", label: "Título" },
              {
                type: "string",
                name: "description",
                label: "Meta descripción (150-160 caracteres)",
                ui: { component: "textarea" },
              },
              {
                type: "string",
                name: "keywords",
                label: "Palabras clave (SEO)",
                ui: { component: "textarea" },
              },
              {
                type: "image",
                name: "ogImage",
                label: "Imagen para redes (1200x630)",
              },
            ],
          },
        ],
      },

      /* ------------------------------------------------------------------ *
       *  2. SERVICIOS -> src/content/servicios/*.md
       * ------------------------------------------------------------------ */
      {
        name: "servicio",
        label: "Servicios",
        path: "src/content/servicios",
        format: "md",
        defaultItem: () => ({ order: 99, featured: false }),
        ui: {
          filename: {
            slugify: (values) =>
              (values?.title ?? "servicio")
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/(^-|-$)/g, ""),
          },
        },
        fields: [
          {
            type: "string",
            name: "title",
            label: "Título",
            isTitle: true,
            required: true,
          },
          {
            type: "string",
            name: "summary",
            label: "Resumen",
            ui: { component: "textarea" },
          },
          { type: "image", name: "image", label: "Imagen" },
          { type: "string", name: "tag", label: "Etiqueta (categoría)" },
          { type: "number", name: "order", label: "Orden de aparición" },
          {
            type: "boolean",
            name: "featured",
            label: "Destacar en la cuadrícula",
          },
          {
            type: "object",
            name: "bullets",
            label: "Qué incluye",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.text ?? "Punto" }) },
            fields: [{ type: "string", name: "text", label: "Texto" }],
          },
          {
            type: "rich-text",
            name: "body",
            label: "Contenido extendido",
            isBody: true,
          },
        ],
      },

      /* ------------------------------------------------------------------ *
       *  3. REFERENCIAS COMERCIALES -> src/content/testimonios/testimonios.json
       * ------------------------------------------------------------------ */
      {
        name: "testimonios",
        label: "Referencias comerciales",
        path: "src/content/testimonios",
        format: "json",
        ui: {
          allowedActions: { create: false, delete: false },
        },
        fields: [
          { type: "string", name: "eyebrow", label: "Etiqueta superior" },
          { type: "string", name: "title", label: "Título de sección" },
          {
            type: "string",
            name: "subtitle",
            label: "Descripción",
            ui: { component: "textarea" },
          },
          {
            type: "object",
            name: "items",
            label: "Empresas de referencia",
            list: true,
            ui: {
              itemProps: (item) => ({ label: item?.author ?? "Empresa" }),
            },
            fields: [
              { type: "string", name: "author", label: "Empresa", required: true },
              { type: "image", name: "logo", label: "Logotipo oficial" },
              { type: "string", name: "role", label: "Unidades entregadas" },
              {
                type: "string",
                name: "quote",
                label: "Descripción del alcance",
                required: true,
                ui: { component: "textarea" },
              },
            ],
          },
        ],
      },

      /* ------------------------------------------------------------------ *
       *  4. CONTACTO (singleton) -> src/content/contacto/contacto.json
       * ------------------------------------------------------------------ */
      {
        name: "contacto",
        label: "Contacto",
        path: "src/content/contacto",
        format: "json",
        ui: {
          allowedActions: { create: false, delete: false },
        },
        fields: [
          { type: "string", name: "eyebrow", label: "Etiqueta superior" },
          { type: "string", name: "title", label: "Título de sección" },
          {
            type: "string",
            name: "subtitle",
            label: "Bajada",
            ui: { component: "textarea" },
          },
          { type: "string", name: "email", label: "Correo electrónico" },
          { type: "string", name: "phone", label: "Teléfono de oficina" },
          { type: "string", name: "mobile", label: "Teléfono celular principal" },
          {
            type: "string",
            name: "whatsapp",
            label: "WhatsApp principal (521...)",
          },
          { type: "string", name: "secondaryMobile", label: "Teléfono celular secundario" },
          {
            type: "string",
            name: "secondaryWhatsapp",
            label: "WhatsApp secundario (521...)",
          },
          {
            type: "string",
            name: "address",
            label: "Dirección",
            ui: { component: "textarea" },
          },
          { type: "string", name: "mapsUrl", label: "URL de Google Maps (embed)" },
          {
            type: "object",
            name: "schedule",
            label: "Horario",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.days ?? "Horario" }) },
            fields: [
              { type: "string", name: "days", label: "Días" },
              { type: "string", name: "hours", label: "Horas" },
            ],
          },
          {
            type: "object",
            name: "form",
            label: "Formulario",
            fields: [
              {
                type: "string",
                name: "action",
                label: "URL de destino (Formspree o mailto)",
              },
              { type: "string", name: "nameLabel", label: "Etiqueta — Nombre" },
              { type: "string", name: "emailLabel", label: "Etiqueta — Correo" },
              { type: "string", name: "messageLabel", label: "Etiqueta — Mensaje" },
              { type: "string", name: "submitLabel", label: "Texto del botón" },
              {
                type: "string",
                name: "privacyNote",
                label: "Aviso de privacidad",
                ui: { component: "textarea" },
              },
            ],
          },
        ],
      },
    ],
  },
});
