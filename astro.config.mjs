// @ts-check
import { defineConfig } from "astro/config";
import icon from "astro-icon";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
// Aporta la directiva `client:tina` para las islas con edición visual de TinaCMS.
// OJO: se importa desde "/integration", no desde la raíz del paquete.
import tinaDirective from "@tinacms/astro/integration";

export default defineConfig({
  // Cámbialo por tu dominio real: alimenta el sitemap y las URLs canónicas del SEO.
  site: "https://tudominio.com",

  // "static" es lo que TinaCloud espera por defecto (todo el contenido se resuelve en build).
  // Si necesitas SSR, cambia a "server" y añade el adaptador (@astrojs/cloudflare, node, etc.).
  output: "static",

  integrations: [react(), sitemap(), tinaDirective(), icon()],

  // Tailwind v4 se instala como plugin de Vite (ya no existe @astrojs/tailwind).
  vite: {
    plugins: [tailwindcss()],
  },
});
