// Tipos de la configuración. Normalmente no necesitas tocar este archivo.

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface Service {
  enabled: boolean;
  name: string;
  description: string;
  duration: string; // ej. "1 h 30 min" (vacío = no se muestra)
  price: string; // ej. "$350" (vacío = "Cotizar")
  priceFrom?: boolean; // true = "desde"
}

export interface ServiceCategory {
  name: string;
  services: Service[];
}

export interface Shade {
  name: string;
  hex: string;
  finish: string; // ej. "Cremoso", "Gel", "Cromado"
}

export interface GalleryItem extends ImageAsset {
  title: string; // nombre del diseño
  tag: string; // debe coincidir con uno de gallery.filters
  technique: string; // ej. "Gelish", "Acrílico"
  shape: string; // ej. "Almendra", "Cuadrada"
  shade?: string; // color de respaldo si la foto no carga
}

export interface BusinessConfig {
  demoMode: boolean;
  name: string;
  tagline: string;
  ownerName: string;
  ownerRole: string;
  contact: { whatsapp: string; phone: string; email: string };
  branding: {
    colors: {
      primary: string;
      secondary: string;
      accent: string;
      background: string;
      surface: string;
      muted: string;
      sand: string;
      ink: string;
    };
    logo: string;
    favicon: string;
  };
  announcement: string[];
  images: Record<"hero" | "studio" | "studioDetail" | "finalCta", ImageAsset>;
  sections: Record<
    | "shades"
    | "services"
    | "gallery"
    | "about"
    | "hygiene"
    | "process"
    | "testimonials"
    | "faq"
    | "booking"
    | "finalCta",
    boolean
  >;
  hero: {
    titleLines: string[];
    titleItalic: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    caption: string;
    facts: { label: string; value: string }[];
  };
  shades: { title: string; season: string; intro: string; items: Shade[] };
  services: { title: string; intro: string; note: string; categories: ServiceCategory[] };
  gallery: { title: string; intro: string; filters: string[]; items: GalleryItem[] };
  about: { title: string; paragraphs: string[]; principles: { title: string; text: string }[] };
  hygiene: { title: string; items: { title: string; text: string }[] };
  process: { title: string; steps: { title: string; text: string }[]; policies: { label: string; text: string }[] };
  location: { address: string; neighborhood: string; city: string; state: string; mapUrl: string; reference: string };
  hours: { days: string; time: string }[];
  booking: {
    preferredDays: string[];
    preferredTimes: string[];
    bookingProvider: "whatsapp" | "external";
    bookingUrl: string;
  };
  whatsappMessages: Record<"general" | "booking" | "service" | "design" | "shade" | "location" | "request", string>;
  testimonials: { text: string; context: string }[];
  faq: { q: string; a: string }[];
  socialMedia: { instagram: string; tiktok: string; facebook: string; instagramHandle: string };
  privacy: { url: string; text: string[] };
  seo: {
    title: string;
    description: string;
    siteUrl: string;
    ogImage: string;
    locale: string;
    keywords: string;
    enableLocalBusinessSchema: boolean;
  };
}
