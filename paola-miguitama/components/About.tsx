"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="sobre-paola" className="relative bg-cream py-24 md:py-36">
      <div className="container-content grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0 rounded-xl2 overflow-hidden shadow-soft">
            <Image
              src="/images/about-paola.png"
              alt="Paola Miguitama, asesora en muebles y decoración"
              fill
              sizes="(max-width: 1024px) 90vw, 500px"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 md:-right-8 bg-primary text-cream rounded-xl2 px-7 py-5 shadow-gold max-w-[220px]">
            <p className="font-display text-3xl">+5</p>
            <p className="eyebrow text-secondary mt-1">años transformando hogares</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="order-1 lg:order-2"
        >
          <span className="eyebrow text-secondary-dark">Sobre Paola</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-primary mt-4 leading-tight">
            Una mirada personal para cada hogar
          </h2>
          <div className="mt-8 h-px w-16 bg-secondary" />
          <p className="mt-8 text-ink/80 text-lg leading-relaxed font-light">
            Soy Paola Miguitama, asesora en muebles y decoración. Ayudo a
            familias dentro y fuera del Ecuador a crear espacios funcionales,
            elegantes y personalizados.
          </p>
          <p className="mt-5 text-ink/70 leading-relaxed font-light">
            Cada proyecto empieza escuchando cómo se vive tu casa: quiénes la
            habitan, qué rutinas la llenan y qué historia quieres contar en
            ella. A partir de ahí, selecciono cada mueble y cada detalle con
            la misma atención que pondría en mi propio hogar.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
