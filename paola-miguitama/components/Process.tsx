"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { processSteps } from "@/lib/data";

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.4"],
  });
  const threadHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="proceso" className="relative bg-cream py-24 md:py-36">
      <div className="container-content">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center mb-16 md:mb-24"
        >
          <span className="eyebrow text-secondary-dark">Cómo trabajamos</span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-primary mt-4">
            Un hilo conductor, de la idea a tu hogar
          </h2>
        </motion.div>

        <div ref={ref} className="relative max-w-3xl mx-auto">
          {/* Base line */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-px bg-primary/10 md:-translate-x-1/2" />
          {/* Animated gold thread */}
          <motion.div
            style={{ height: threadHeight }}
            className="absolute left-[27px] md:left-1/2 top-0 w-px bg-secondary md:-translate-x-1/2"
          />

          <ol className="space-y-14 md:space-y-20">
            {processSteps.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <li key={step.title} className="relative">
                  <div
                    className={`md:grid md:grid-cols-2 md:gap-14 items-center`}
                  >
                    <motion.div
                      initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.7 }}
                      className={`pl-16 md:pl-0 ${
                        isLeft
                          ? "md:col-start-1 md:text-right md:pr-4"
                          : "md:col-start-2 md:pl-4"
                      }`}
                    >
                      <span className="eyebrow text-secondary-dark">
                        Paso 0{i + 1}
                      </span>
                      <h3 className="font-display text-2xl text-primary mt-2">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-ink/70 font-light leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="absolute left-[27px] md:left-1/2 top-1 w-3.5 h-3.5 rounded-full bg-secondary ring-4 ring-cream md:-translate-x-1/2"
                  />
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
