import { useEffect, useState } from "react";
import { externalLinkProps, waLink } from "../lib/whatsapp";
import { WhatsAppIcon } from "./ui";

/* Botón flotante discreto: aparece después de la portada. */
export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a
      href={waLink("general")}
      {...externalLinkProps}
      aria-label="Escribir por WhatsApp"
      className={`meta fixed bottom-4 right-4 z-40 flex h-12 items-center gap-2.5 bg-ink px-4 text-milk shadow-[0_16px_40px_-18px_rgba(0,0,0,.7)] transition-all duration-500 hover:bg-cherry sm:bottom-6 sm:right-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-[18px] w-[18px]" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
