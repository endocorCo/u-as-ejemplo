/* Piezas compartidas: entradas al scroll, fotos con respaldo, logotipo,
   etiquetas, encabezados de sección e íconos de marcas. */
import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { businessConfig } from "../config/business";
import type { ImageAsset } from "../lib/types";
import { Wordmark } from "./Wordmark";

/* ---------- Entrada al hacer scroll ---------- */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
  mode = "reveal",
  ...rest
}: {
  children?: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
  mode?: "reveal" | "unveil";
  [key: string]: unknown;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) return setVisible(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`${mode} ${visible ? "is-visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ---------- Foto con respaldo ----------
   Si la foto no existe o falla, se muestra una muestra de color con textura
   (como una tarjeta de esmalte), nunca una imagen rota. */
export function Photo({
  image,
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  shade = "var(--brand-primary)",
  label,
}: {
  image: ImageAsset;
  className?: string;
  priority?: boolean;
  sizes?: string;
  shade?: string;
  label?: string;
}) {
  const [failed, setFailed] = useState(!image.src);
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: shade }}>
      {failed ? (
        <div role="img" aria-label={image.alt} className="grain absolute inset-0">
          <div
            className="absolute inset-0"
            style={{ background: "radial-gradient(120% 90% at 20% 0%, rgba(255,255,255,.28), transparent 55%)" }}
          />
          {label && (
            <span className="meta absolute bottom-3 left-3 text-[10px] mix-blend-difference text-white/80">
              {label}
            </span>
          )}
        </div>
      ) : (
        <img
          src={image.src}
          alt={image.alt}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}

/* ---------- Logotipo ----------
   branding.logo con ruta = imagen del cliente. Vacío = logotipo NÁCAR dibujado. */
export function Logo({ className = "", variant = "text" }: { className?: string; variant?: "text" | "display" }) {
  const { logo } = businessConfig.branding;
  if (logo) return <img src={logo} alt={businessConfig.name} className={`w-auto ${className}`} />;
  return <Wordmark variant={variant} className={className} title={businessConfig.name} />;
}

/* ---------- Etiqueta de contenido de ejemplo (solo en demoMode) ---------- */
export function DemoTag({
  children = "Contenido de ejemplo",
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  if (!businessConfig.demoMode) return null;
  return <span className={`demo-tag ${className}`}>{children}</span>;
}

/* ---------- Cabecera de sección: índice técnico + título grande ---------- */
export function SectionHead({
  index,
  label,
  title,
  id,
  aside,
  light = false,
  className = "",
}: {
  index: string;
  label: string;
  title: ReactNode;
  id: string;
  aside?: ReactNode;
  light?: boolean;
  className?: string;
}) {
  const line = light ? "border-milk/20" : "border-ink/15";
  const muted = light ? "text-milk/55" : "text-taupe";
  return (
    <div className={className}>
      <div className={`meta flex items-center justify-between border-t ${line} pt-3 ${muted}`}>
        <span>
          ({index}) {label}
        </span>
        <span className="hidden sm:inline">
          {businessConfig.name} / {businessConfig.tagline}
        </span>
      </div>
      <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
        <Reveal as="h2" id={id} className={`h-section lg:col-span-7 ${light ? "text-milk" : "text-ink"}`}>
          {title}
        </Reveal>
        {aside && (
          <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
            {aside}
          </Reveal>
        )}
      </div>
    </div>
  );
}

/* ---------- Íconos de marcas (SVG propios) ---------- */
export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.2-1.36A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.08.8.82-3-.2-.31a8.2 8.2 0 1 1 6.94 3.84Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.66.31 2.8 2.8 0 0 0-.87 2.07 4.9 4.9 0 0 0 1.02 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.69 2.23.75 3.03.63.49-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}
export function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  );
}
export function TikTokIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v2.6c-1.4.1-2.6-.3-3.9-1.1v5.6c0 7.1-7.7 9.3-10.8 4.2-2-3.3-.8-9.1 5.6-9.3v2.8c-.5.1-1 .2-1.4.4-1.4.5-2.2 1.4-2 3 .4 3.1 6.1 4 5.6-2V3h3Z" />
    </svg>
  );
}
export function FacebookIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.86.25-1.45 1.5-1.45h1.5V4.47A20 20 0 0 0 14.3 4.3c-2.2 0-3.7 1.34-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
    </svg>
  );
}

export const pad2 = (n: number) => String(n).padStart(2, "0");
