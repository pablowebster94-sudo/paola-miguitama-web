"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/data";

export default function CTA() {
  return (
    <section className="relative bg-primary py-24 md:py-32 overflow-hidden">
      <Image
        src="/images/cta-bg.png"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="object-cover opacity-25 pointer-events-none"
      />
      <div className="absolute inset-0 bg-primary/85 pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="cta-lines"
              width="80"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              <path d="M0 80 L80 0" stroke="#C7A86D" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-lines)" />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative container-content text-center"
      >
        <span className="eyebrow text-secondary">Comencemos</span>
        <h2 className="font-display text-3xl md:text-4xl lg:text-6xl text-cream mt-5 max-w-3xl mx-auto leading-tight">
          Transformemos juntos el hogar de tus sueños.
        </h2>
        <p className="mt-6 text-cream/70 font-light max-w-lg mx-auto">
          Escríbeme por WhatsApp y coordinamos tu primera asesoría, sin
          costo ni compromiso.
        </p>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-secondary text-primary px-10 py-5 text-lg font-medium tracking-wide shadow-gold transition-transform duration-300 hover:-translate-y-1 hover:bg-secondary-light"
        >
          <MessageCircle size={22} />
          Escríbeme por WhatsApp
        </a>
      </motion.div>
    </section>
  );
}
