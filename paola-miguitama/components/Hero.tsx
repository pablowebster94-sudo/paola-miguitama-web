"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/data";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] flex items-end overflow-hidden bg-primary"
    >
      <Image
        src="/images/hero-sala.png"
        alt="Sala elegante diseñada por Paola Miguitama"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-primary/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-transparent to-transparent" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 container-content pb-24 md:pb-32 pt-40"
      >
        <motion.span
          variants={item}
          className="eyebrow inline-block text-secondary mb-6"
        >
          Asesoría en Muebles &amp; Decoración · Ecuador
        </motion.span>

        <motion.h1
          variants={item}
          className="font-display text-cream text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.08] max-w-3xl"
        >
          Diseñamos el hogar que siempre imaginaste.
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 text-cream/85 text-base md:text-lg max-w-xl font-light leading-relaxed"
        >
          Asesoría personalizada en muebles y decoración para transformar cada
          espacio en un lugar único.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-secondary text-primary px-8 py-4 font-medium tracking-wide shadow-gold transition-transform duration-300 hover:-translate-y-0.5 hover:bg-secondary-light"
          >
            <MessageCircle size={18} />
            Agenda tu asesoría
          </a>
          <a
            href="#galeria"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/40 text-cream px-8 py-4 font-medium tracking-wide transition-colors duration-300 hover:bg-cream/10"
          >
            Ver proyectos
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#sobre-paola"
        aria-label="Desplázate hacia abajo"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="hidden md:flex absolute bottom-10 right-10 z-10 items-center gap-3 text-cream/80"
      >
        <span className="eyebrow [writing-mode:vertical-rl]">Descubre más</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  );
}
