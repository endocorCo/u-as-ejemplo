import { businessConfig } from "../config/business";

/** Aplica los colores de business.ts como variables CSS en todo el sitio. */
export function applyTheme() {
  const root = document.documentElement.style;
  for (const [key, value] of Object.entries(businessConfig.branding.colors)) {
    root.setProperty(`--brand-${key}`, value);
  }
}

/** Navegación generada a partir de las secciones activas. */
export function navItems() {
  const s = businessConfig.sections;
  return [
    { id: "servicios", label: "Servicios", show: s.services },
    { id: "lookbook", label: "Lookbook", show: s.gallery },
    { id: "colores", label: "Colores", show: s.shades },
    { id: "estudio", label: "Estudio", show: s.about },
    { id: "preguntas", label: "FAQ", show: s.faq },
  ].filter((i) => i.show);
}

/** Orden de las secciones numeradas. El número se recalcula si ocultas alguna. */
const ORDER = ["gallery", "services", "shades", "about", "process", "testimonials", "faq", "booking"] as const;
export function sectionIndex(key: (typeof ORDER)[number]): string {
  const visible = ORDER.filter((k) => businessConfig.sections[k]);
  return String(visible.indexOf(key) + 1).padStart(2, "0");
}
