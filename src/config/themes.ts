/**
 * Fuente unica de verdad para el selector de temas.
 *
 * PARA CAMBIAR LOS TEMAS:
 *   1. Edita este array (value = nombre exacto del tema en daisyUI).
 *   2. Edita la lista `themes:` del bloque `@plugin "daisyui"` en src/styles/global.css.
 * Nada mas. El navbar y el script anti-FOUC leen de aqui.
 */
export type ThemeOption = {
  value: string;
  label: string;
  /** Muestrario de color para el preview del selector (base-100, primary, accent) */
  swatch: [string, string, string];
};

export const THEMES: ThemeOption[] = [
  {
    value: "imago-dark",
    label: "IMAGO DARK",
    swatch: ["#ACFF11", "#03045e", "#040609"],
  },
  { value: "imago", label: "IMAGO", swatch: ["#ACFF11", "#03045e", "#f8f8f8"] },
  {
    value: "corporate",
    label: "Corporativo",
    swatch: ["#ffffff", "#4b6bfb", "#1fb2a5"],
  },
  { value: "luxury", label: "Lujo", swatch: ["#09090b", "#ffffff", "#d4a464"] },
  {
    value: "emerald",
    label: "Esmeralda",
    swatch: ["#ffffff", "#66cc8a", "#eeaf3a"],
  },
];

export const DEFAULT_THEME = "imago";
export const THEME_STORAGE_KEY = "theme";
