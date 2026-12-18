/* --------------------------------------------------------------------------
   Plugin de Vite: inyecta SEO, Open Graph, colores y favicon desde
   business.ts directamente en index.html al compilar. Así los buscadores y
   las vistas previas de WhatsApp/Facebook leen los datos correctos sin
   ejecutar JavaScript. No necesitas editar este archivo.
   -------------------------------------------------------------------------- */
import type { Plugin } from "vite";
import { businessConfig as cfg } from "../config/business";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function absolute(path: string): string {
  if (!path || /^https?:\/\//.test(path) || !cfg.seo.siteUrl) return path;
  return cfg.seo.siteUrl.replace(/\/$/, "") + (path.startsWith("/") ? path : `/${path}`);
}

function localBusinessSchema(): string {
  const { location, seo } = cfg;
  // Solo se genera con una dirección real configurada y la opción activada.
  if (!seo.enableLocalBusinessSchema || !location.address || cfg.demoMode) return "";
  const data = {
    "@context": "https://schema.org",
    "@type": "NailSalon",
    name: cfg.name,
    description: seo.description,
    url: seo.siteUrl || undefined,
    telephone: cfg.contact.phone || undefined,
    email: cfg.contact.email || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: [location.address, location.neighborhood].filter(Boolean).join(", "),
      addressLocality: location.city || undefined,
      addressRegion: location.state || undefined,
      addressCountry: "MX",
    },
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

export function seoPlugin(): Plugin {
  return {
    name: "business-seo",
    transformIndexHtml(html) {
      const c = cfg.branding.colors;
      const ogImage = absolute(cfg.seo.ogImage);
      const tags = [
        `<title>${esc(cfg.seo.title)}</title>`,
        `<meta name="description" content="${esc(cfg.seo.description)}" />`,
        cfg.seo.keywords && `<meta name="keywords" content="${esc(cfg.seo.keywords)}" />`,
        `<meta name="theme-color" content="${esc(c.background)}" />`,
        `<link rel="icon" href="${esc(cfg.branding.favicon)}" />`,
        cfg.seo.siteUrl && `<link rel="canonical" href="${esc(cfg.seo.siteUrl)}" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:locale" content="${esc(cfg.seo.locale)}" />`,
        `<meta property="og:site_name" content="${esc(cfg.name)}" />`,
        `<meta property="og:title" content="${esc(cfg.seo.title)}" />`,
        `<meta property="og:description" content="${esc(cfg.seo.description)}" />`,
        cfg.seo.siteUrl && `<meta property="og:url" content="${esc(cfg.seo.siteUrl)}" />`,
        ogImage && `<meta property="og:image" content="${esc(ogImage)}" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<style>:root{${Object.entries(c)
          .map(([k, v]) => `--brand-${k}:${v}`)
          .join(";")}}</style>`,
        localBusinessSchema(),
      ]
        .filter(Boolean)
        .join("\n    ");
      return html.replace("<!-- SEO -->", tags);
    },
  };
}
