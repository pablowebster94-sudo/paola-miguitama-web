import { Instagram, Facebook, Mail, MapPin, MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/lib/data";

const quickLinks = [
  { label: "Sobre Paola", href: "#sobre-paola" },
  { label: "Servicios", href: "#servicios" },
  { label: "Cómo trabajamos", href: "#proceso" },
  { label: "Proyectos", href: "#galeria" },
  { label: "Testimonios", href: "#testimonios" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-cream/80">
      <div className="container-content py-16 grid gap-12 md:grid-cols-4">
        <div>
          <p className="font-display text-2xl text-cream">Paola Miguitama</p>
          <p className="mt-3 text-sm text-cream/60 font-light leading-relaxed max-w-xs">
            Asesoría en muebles y decoración para hogares en Ecuador y para
            familias ecuatorianas en el exterior.
          </p>
          <div className="flex gap-4 mt-6">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-cream/15 hover:border-secondary hover:text-secondary transition-colors"
            >
              <Instagram size={18} />
            </a>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-cream/15 hover:border-secondary hover:text-secondary transition-colors"
            >
              <Facebook size={18} />
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-cream/15 hover:border-secondary hover:text-secondary transition-colors"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        <div>
          <p className="eyebrow text-secondary mb-5">Enlaces rápidos</p>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-cream/70 hover:text-secondary transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-secondary mb-5">Contacto</p>
          <ul className="space-y-3 text-sm text-cream/70">
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-secondary" />
              {site.email}
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle size={16} className="text-secondary" />
              {site.phoneDisplay}
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-secondary" />
              {site.location}
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-secondary mb-5">Agenda tu asesoría</p>
          <p className="text-sm text-cream/60 font-light leading-relaxed mb-5">
            Cuéntame sobre tu espacio y empecemos a diseñar juntos.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-secondary text-primary px-6 py-3 text-sm font-medium tracking-wide hover:bg-secondary-light transition-colors"
          >
            Escríbeme ahora
          </a>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-content py-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-cream/50">
          <p>© {year} Paola Miguitama. Todos los derechos reservados.</p>
          <p>Diseño y desarrollo premium para AdVibe Agencia.</p>
        </div>
      </div>
    </footer>
  );
}
