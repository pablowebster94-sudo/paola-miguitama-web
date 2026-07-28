"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 5500);
    return () => clearInterval(id);
  }, [paused]);

  const t = testimonials[index];

  return (
    <section
      id="testimonios"
      className="relative bg-cream py-24 md:py-36 overflow-hidden"
    >
      <div className="container-content">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center mb-14"
        >
          <span className="eyebrow text-secondary-dark">Testimonios</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-primary mt-4">
            Historias de hogares transformados
          </h2>
        </motion.div>

        <div
          className="relative max-w-2xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Quote
            className="absolute -top-8 left-1/2 -translate-x-1/2 text-secondary/30"
            size={48}
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl2 shadow-soft px-8 py-12 md:px-14 md:py-14 text-center"
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="text-secondary fill-secondary"
                  />
                ))}
              </div>
              <p className="font-display text-xl md:text-2xl text-primary leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center justify-center gap-4 mt-8">
                <div className="relative w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="text-left">
                  <p className="font-medium text-ink">{t.name}</p>
                  <p className="text-sm text-ink/50">{t.location}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((item, i) => (
              <button
                key={item.name}
                aria-label={`Ver testimonio de ${item.name}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-8 bg-secondary" : "w-1.5 bg-primary/15"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
