"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="servicios" className="relative bg-primary py-24 md:py-36">
      <div className="container-content">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center mb-16 md:mb-20"
        >
          <span className="eyebrow text-secondary">Servicios</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-cream mt-4">
            Todo lo que tu espacio necesita
          </h2>
          <p className="mt-5 text-cream/70 font-light leading-relaxed">
            Un servicio integral, pensado para acompañarte desde la primera
            idea hasta el último detalle instalado en tu hogar.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                className="group relative rounded-xl2 bg-cream/5 border border-cream/10 p-8 transition-all duration-500 hover:bg-cream hover:border-transparent hover:shadow-soft hover:-translate-y-1"
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-secondary/15 text-secondary transition-colors duration-500 group-hover:bg-primary group-hover:text-secondary">
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl text-cream mt-6 transition-colors duration-500 group-hover:text-primary">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-cream/60 font-light leading-relaxed transition-colors duration-500 group-hover:text-ink/70">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
