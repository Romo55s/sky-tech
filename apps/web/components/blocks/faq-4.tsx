"use client";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { Plus, Minus } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const maintenanceFaqs = [
  {
    q: "¿Qué significa helicóptero clase 2?",
    a: "Es una categoría técnica para helicópteros dentro de la clasificación de talleres aeronáuticos. Se determina por el peso máximo de despegue de la aeronave.",
  },
  {
    q: "¿Qué significa motor clase 3?",
    a: "La clase 3 corresponde a motores de turbina. En Sky Tech atendemos los Pratt & Whitney PW206C y PW207C.",
  },
  {
    q: "¿Para qué me sirve conocer estas clases?",
    a: "Te ayudan a identificar si tu solicitud corresponde al helicóptero o al motor. El servicio específico se confirma según el modelo, el trabajo requerido y el alcance aprobado para el taller.",
  },
  {
    q: "¿Clase 2 y clase 3 significan lo mismo?",
    a: "No. El número se aplica a una especialidad concreta: aquí clase 2 identifica la clasificación de helicópteros y clase 3 la de motores de turbina.",
  },
  {
    q: "¿Qué variantes del AW109 y qué motores atienden?",
    a: "Atendemos las variantes Echo, Grand y GrandNew, además de los motores Pratt & Whitney PW206C y PW207C.",
  },
  {
    q: "¿Dónde se puede realizar el mantenimiento?",
    a: "Sky Tech coordina el servicio en su base de Helicopters Valley, en Bosque Real, o en la ubicación de la aeronave, según el trabajo requerido.",
  },
];

export type FaqItem = { q: string; a: string };

export default function Faq4({
  title = "Preguntas frecuentes",
  description = "Qué significan las clases técnicas y cómo se relacionan con el servicio para tu aeronave.",
  items = maintenanceFaqs,
}: {
  title?: string;
  description?: string;
  items?: FaqItem[];
}) {
  const id = useId();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(0);

  return (
    <section
      aria-labelledby={id}
      className="relative min-h-0 w-full overflow-hidden bg-[#f2f5f8] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 right-0 px-4 sm:px-6 lg:px-8"
      >
        <div className="relative max-w-[1400px] mx-auto w-full h-full">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.6fr] gap-10 lg:gap-20 h-full">
            <div className="relative hidden lg:block">
              <div className="absolute inset-y-0 left-0 w-px border-l border-dashed border-neutral-300 dark:border-neutral-800" />
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 w-px border-l border-dashed border-neutral-300 dark:border-neutral-800" />
              <div className="absolute inset-y-0 right-0 w-px border-l border-dashed border-neutral-300 dark:border-neutral-800" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative max-w-[1400px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.6fr] gap-10 lg:gap-20">
          <div className="relative flex flex-col gap-6 pl-6">
            <motion.h2
              id={id}
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: EASE }}
              className="text-4xl font-medium leading-[1.05] tracking-tight text-[#0d131a] text-balance sm:text-5xl"
            >
              {title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.06 }}
              className="max-w-sm text-base leading-relaxed text-[#526477] sm:text-lg"
            >
              {description}
            </motion.p>
          </div>

          <div className="relative">
            <div className="flex flex-col">
              {items.map((faq, i) => {
                const isOpen = open === i;
                const panelId = `${id}-answer-${i}`;
                return (
                  <motion.div
                    key={faq.q}
                    initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.05 * i }}
                    className={`relative py-7 pl-6 pr-4 sm:py-9 ${
                      i !== items.length - 1
                        ? "border-b border-[#d5dee8]"
                        : ""
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="group relative flex w-full cursor-pointer items-start gap-4 rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1651e0] focus-visible:ring-offset-4 sm:gap-6"
                    >
                      <span
                        aria-hidden
                        className="absolute -left-[27px] top-[17px] h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#1651e0]"
                      />
                      <span className="flex-1 pt-1 text-base font-medium text-[#0d131a] sm:text-lg">
                        {faq.q}
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                          isOpen
                            ? "bg-[#1651e0] text-white"
                            : "bg-white text-[#0d131a] group-hover:bg-[#e5edf5]"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" strokeWidth={1.75} />
                        ) : (
                          <Plus className="h-4 w-4" strokeWidth={1.75} />
                        )}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: reduce ? 0 : 0.35,
                            ease: EASE,
                          }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-3xl pr-12 pt-4 text-sm leading-relaxed text-[#526477] sm:text-base">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
