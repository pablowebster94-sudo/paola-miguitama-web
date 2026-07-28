"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { site, whatsappLink } from "@/lib/data";

const navLinks = [
  { label: "Sobre Paola", href: "#sobre-paola" },
  { label: "Servicios", href: "#servicios" },
  { label: "Cómo trabajamos", href: "#proceso" },
  { label: "Proyectos", href: "#galeria" },
  { label: "Testimonios", href: "#testimonios" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/90 backdrop-blur-md shadow-[0_2px_20px_rgba(33,72,63,0.08)]"
          : "bg-transparent"
      }`}
    >
      <nav className="container-content flex items-center justify-between h-20 md:h-24">
        <a
          href="#inicio"
          className={`font-display text-xl md:text-2xl tracking-wide transition-colors ${
            scrolled ? "text-primary" : "text-cream"
          }`}
        >
          Paola Miguitama
        </a>

        <ul className="hidden lg:flex items-center gap-9">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`eyebrow relative transition-colors hover:text-secondary ${
                  scrolled ? "text-ink" : "text-cream/90"
                } after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-secondary after:transition-all hover:after:w-full`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden lg:inline-flex items-center rounded-full px-6 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 ${
            scrolled
              ? "bg-primary text-cream hover:bg-primary-light"
              : "bg-cream/10 text-cream border border-cream/40 hover:bg-cream/20"
          }`}
        >
          Agenda tu asesoría
        </a>

        <button
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden p-2 rounded-full transition-colors ${
            scrolled ? "text-primary" : "text-cream"
          }`}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="lg:hidden bg-cream border-t border-primary/10 overflow-hidden"
          >
            <ul className="container-content flex flex-col gap-1 py-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-ink font-medium tracking-wide border-b border-primary/5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full justify-center items-center rounded-full bg-primary text-cream px-6 py-3 font-medium"
                >
                  Agenda tu asesoría
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
