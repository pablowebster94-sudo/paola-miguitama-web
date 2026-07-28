"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryItems, type GalleryCategory } from "@/lib/data";

const categories: Array<GalleryCategory | "Todos"> = [
  "Todos",
  "Salas",
  "Comedores",
  "Dormitorios",
  "Decoración",
];

export default function Gallery() {
  const [active, setActive] = useState<(typeof categories)[number]>("Todos");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      active === "Todos"
        ? galleryItems
        : galleryItems.filter((item) => item.category === active),
    [active]
  );

  const openLightbox = (id: string) => {
    const idx = filtered.findIndex((item) => item.id === id);
    setLightboxIndex(idx);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const step = (dir: 1 | -1) => {
    if (lightboxIndex === null) return;
    const next = (lightboxIndex + dir + filtered.length) % filtered.length;
    setLightboxIndex(next);
  };

  const active_item = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section id="galeria" className="relative bg-cream py-24 md:py-36">
      <div className="container-content">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          <span className="eyebrow text-secondary-dark">Proyectos</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-primary mt-4">
            Espacios que hablan por sí solos
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full px-5 py-2 text-sm font-medium tracking-wide transition-all duration-300 border ${
                active === cat
                  ? "bg-primary text-cream border-primary"
                  : "bg-transparent text-ink/70 border-primary/15 hover:border-secondary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [&>*]:mb-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.button
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                onClick={() => openLightbox(item.id)}
                className="group relative block w-full break-inside-avoid rounded-xl2 overflow-hidden shadow-card text-left"
                style={{ aspectRatio: `${item.width}/${item.height}` }}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 30vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="eyebrow text-secondary">{item.category}</span>
                  <p className="text-cream font-display text-lg mt-1">
                    {item.title}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {active_item && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-primary-dark/95 backdrop-blur-sm flex items-center justify-center px-4"
            onClick={closeLightbox}
          >
            <button
              aria-label="Cerrar"
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-cream/80 hover:text-cream transition-colors"
            >
              <X size={30} />
            </button>

            <button
              aria-label="Anterior"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              className="absolute left-4 md:left-8 text-cream/70 hover:text-secondary transition-colors"
            >
              <ChevronLeft size={36} />
            </button>

            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="relative w-full max-w-3xl aspect-[4/5] rounded-xl2 overflow-hidden shadow-soft"
            >
              <Image
                src={active_item.image}
                alt={active_item.title}
                fill
                sizes="90vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary-dark/90 to-transparent p-6">
                <span className="eyebrow text-secondary">
                  {active_item.category}
                </span>
                <p className="text-cream font-display text-xl mt-1">
                  {active_item.title}
                </p>
              </div>
            </motion.div>

            <button
              aria-label="Siguiente"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              className="absolute right-4 md:right-8 text-cream/70 hover:text-secondary transition-colors"
            >
              <ChevronRight size={36} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
