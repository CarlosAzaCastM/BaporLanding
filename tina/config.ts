import { defineConfig } from "tinacms";

/**
 * ============================================================================
 *  TinaCMS — esquema del sitio
 * ============================================================================
 *  Cada `collection` se convierte en una pantalla del panel /admin.
 *  Reglas que sigo aqui:
 *    - `ui.router` habilita el boton "Edit this page" y la edicion contextual.
 *    - Los singletons (contacto, ajustes del sitio) usan `ui.allowedActions`
 *      para que el editor NO pueda crear ni borrar archivos por error.
 *    - Los listados (servicios, testimonios) si permiten agregar y eliminar.
 * ============================================================================
 */

const branch =
  process.env.TINA_BRANCH || // 1. Fuerza la variable que tú definas
  process.env.CF_PAGES_BRANCH || // 2. Variable nativa de Cloudflare
  "main";

export default defineConfig({
  branch,
  clientId: process.env.PUBLIC_TINA_CLIENT_ID!, // app.tina.io -> Overview
  token: process.env.TINA_TOKEN!, // token de solo lectura

  build: {
    outputFolder: "admin", // el panel queda en /admin
    publicFolder: "public",
  },

  media: {
    tina: {
      mediaRoot: "images", // los archivos suben a public/images
      publicFolder: "public",
    },
  },

  schema: {
    collections: [
      /* ------------------------------------------------------------------ *
       *  1. AJUSTES GENERALES  (singleton)  -> src/content/site/site.json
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
              { type: "string", name: "tagline", label: "Frase corta" },
            ],
          },
          {
            type: "object",
            name: "nav",
            label: "Enlaces del menu",
            list: true,
            ui: {
              itemProps: (item) => ({ label: item?.label ?? "Enlace" }),
            },
            fields: [
              { type: "string", name: "label", label: "Texto", required: true },
              {
                type: "string",
                name: "href",
                label: "Destino (#seccion o URL)",
                required: true,
              },
            ],
          },
          {
            type: "object",
            name: "cta",
            label: "Boton principal del navbar",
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
              {
                type: "string",
                name: "titleLead",
                label: "Titulo — primera parte",
              },
              {
                type: "string",
                name: "titleHighlight",
                label: "Titulo — palabra destacada",
              },
              {
                type: "string",
                name: "subtitle",
                label: "Subtitulo",
                ui: { component: "textarea" },
              },
              {
                type: "string",
                name: "primaryLabel",
                label: "Boton principal — texto",
              },
              {
                type: "string",
                name: "primaryHref",
                label: "Boton principal — destino",
              },
              {
                type: "string",
                name: "secondaryLabel",
                label: "Boton secundario — texto",
              },
              {
                type: "string",
                name: "secondaryHref",
                label: "Boton secundario — destino",
              },
              { type: "image", name: "image", label: "Imagen o mockup" },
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
                  {
                    type: "string",
                    name: "suffix",
                    label: "Sufijo (%, +, k...)",
                  },
                  { type: "string", name: "label", label: "Descripcion" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "features",
            label: "Beneficios",
            fields: [
              { type: "string", name: "eyebrow", label: "Etiqueta superior" },
              { type: "string", name: "title", label: "Titulo de seccion" },
              {
                type: "string",
                name: "subtitle",
                label: "Bajada",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "items",
                label: "Tarjetas",
                list: true,
                ui: {
                  itemProps: (item) => ({ label: item?.title ?? "Beneficio" }),
                },
                fields: [
                  {
                    type: "string",
                    name: "icon",
                    label: "Icono",
                    options: [
                      // --- Los que agregaste en el JSON ---
                      "lucide:heart", // corazon
                      "lucide:rocket", // cohete

                      // --- Negocios y Resultados ---
                      "lucide:trending-up", // Flecha hacia arriba (crecimiento)
                      "lucide:target", // Diana/Objetivo
                      "lucide:award", // Medalla/Premio
                      "lucide:briefcase", // Maletín
                      "lucide:pie-chart", // Gráfica de pastel
                      "lucide:lightbulb", // Foco (ideas/innovación)

                      // --- Comunicación y Contacto ---
                      "lucide:message-circle", // Burbuja de chat
                      "lucide:mail", // Correo
                      "lucide:phone", // Teléfono
                      "lucide:megaphone", // Megáfono (anuncios/marketing)
                      "lucide:users", // Grupo de usuarios (audiencia/equipo)

                      // --- Tecnología y Web ---
                      "lucide:globe", // Mundo/Web
                      "lucide:laptop", // Computadora portátil
                      "lucide:smartphone", // Teléfono móvil
                      "lucide:database", // Base de datos
                      "lucide:code", // Símbolo de código
                      "lucide:cpu", // Procesador

                      // --- Seguridad y Confianza ---
                      "lucide:check-circle-2", // Palomita de verificación
                      "lucide:lock", // Candado
                      "lucide:shield-check", // Escudo con palomita
                    ],
                  },
                  { type: "string", name: "title", label: "Titulo" },
                  {
                    type: "string",
                    name: "description",
                    label: "Descripcion",
                    ui: { component: "textarea" },
                  },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "footer",
            label: "Pie de pagina",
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
                label: "Enlaces legales",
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
                label: "Redes sociales",
                list: true,
                ui: {
                  itemProps: (item) => ({ label: item?.network ?? "Red" }),
                },
                fields: [
                  {
                    type: "string",
                    name: "network",
                    label: "Red",
                    options: [
                      "LinkedIn",
                      "Instagram",
                      "Facebook",
                      "X",
                      "YouTube",
                      "GitHub",
                    ],
                  },
                  { type: "string", name: "href", label: "URL" },
                ],
              },
              {
                type: "string",
                name: "copyright",
                label: "Aviso de copyright",
              },
            ],
          },
          {
            type: "object",
            name: "seo",
            label: "SEO por defecto",
            fields: [
              { type: "string", name: "title", label: "Titulo" },
              {
                type: "string",
                name: "description",
                label: "Meta descripcion (150-160 caracteres)",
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
       *  2. APARTADO DINAMICO: SERVICIOS  -> src/content/servicios/*.md
       *     El editor puede agregar y eliminar tarjetas libremente.
       * ------------------------------------------------------------------ */
      {
        name: "servicio",
        label: "Servicios",
        path: "src/content/servicios",
        format: "md",
        defaultItem: () => ({ order: 99, featured: false }),
        ui: {
          filename: {
            // Nombre de archivo sugerido a partir del titulo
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
            label: "Titulo",
            isTitle: true,
            required: true,
          },
          {
            type: "string",
            name: "summary",
            label: "Resumen (1-2 lineas)",
            ui: { component: "textarea" },
          },
          { type: "image", name: "image", label: "Imagen" },
          { type: "string", name: "tag", label: "Etiqueta (categoria)" },
          { type: "number", name: "order", label: "Orden de aparicion" },
          {
            type: "boolean",
            name: "featured",
            label: "Destacar en la cuadricula",
          },
          {
            type: "object",
            name: "bullets",
            label: "Puntos clave",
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
       *  3. TESTIMONIOS (singleton con lista interna)
       * ------------------------------------------------------------------ */
      {
        name: "testimonios",
        label: "Testimonios",
        path: "src/content/testimonios",
        format: "json",
        ui: {
          allowedActions: { create: false, delete: false },
        },
        fields: [
          { type: "string", name: "eyebrow", label: "Etiqueta superior" },
          { type: "string", name: "title", label: "Titulo de seccion" },
          {
            type: "object",
            name: "items",
            label: "Testimonios",
            list: true,
            ui: {
              itemProps: (item) => ({ label: item?.author ?? "Testimonio" }),
            },
            fields: [
              {
                type: "string",
                name: "quote",
                label: "Cita",
                required: true,
                ui: { component: "textarea" },
              },
              { type: "string", name: "author", label: "Nombre" },
              { type: "string", name: "role", label: "Puesto y empresa" },
              { type: "image", name: "avatar", label: "Foto" },
            ],
          },
        ],
      },

      /* ------------------------------------------------------------------ *
       *  4. CONTACTO (singleton)  -> src/content/contacto/contacto.json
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
          { type: "string", name: "title", label: "Titulo de seccion" },
          {
            type: "string",
            name: "subtitle",
            label: "Bajada",
            ui: { component: "textarea" },
          },
          { type: "string", name: "email", label: "Correo electronico" },
          { type: "string", name: "phone", label: "Telefono" },
          {
            type: "string",
            name: "whatsapp",
            label: "WhatsApp (formato 5214491234567)",
          },
          {
            type: "string",
            name: "address",
            label: "Direccion",
            ui: { component: "textarea" },
          },
          { type: "string", name: "mapsUrl", label: "URL de Google Maps" },
          {
            type: "object",
            name: "schedule",
            label: "Horario",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.days ?? "Horario" }) },
            fields: [
              { type: "string", name: "days", label: "Dias" },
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
                label: "URL de destino (Formspree, etc.)",
              },
              { type: "string", name: "nameLabel", label: "Etiqueta — Nombre" },
              {
                type: "string",
                name: "emailLabel",
                label: "Etiqueta — Correo",
              },
              {
                type: "string",
                name: "messageLabel",
                label: "Etiqueta — Mensaje",
              },
              { type: "string", name: "submitLabel", label: "Texto del boton" },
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
