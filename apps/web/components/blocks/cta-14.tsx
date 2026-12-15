"use client";

import { useId } from "react";
import { ArrowRight } from "lucide-react";
import { motion, type Variants } from "motion/react";

const panel: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.09,
      delayChildren: 0.1,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const arrow: Variants = {
  hover: { x: 3, transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] } },
};

export default function CTA14() {
  const id = useId();

  return (
    <section
      aria-labelledby={id}
      className="relative w-full overflow-hidden bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 dark:bg-neutral-950"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div
          variants={panel}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="relative grid gap-8 overflow-hidden rounded-3xl bg-neutral-950 px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 lg:px-16 lg:py-14 dark:bg-neutral-900 dark:ring-1 dark:ring-white/10"
        >
          <div className="max-w-3xl">
            <motion.h2
              id={id}
              variants={item}
              className="text-3xl font-medium leading-[1.08] tracking-tight text-white text-balance sm:text-4xl md:text-5xl"
            >
              Mantenimiento para helicópteros AW109 y sus motores.
            </motion.h2>
            <motion.p
              variants={item}
              className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg"
            >
              Atención para las variantes Echo, Grand y GrandNew, y motores Pratt & Whitney PW206C y PW207C. Cuéntanos qué equipo tienes y qué servicio necesitas.
            </motion.p>
          </div>

          <motion.div
            variants={item}
            className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row"
          >
            <motion.a
              href="/contacto"
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="sky-button landing-action w-full sm:w-auto"
            >
              Solicitar una revisión
              <motion.span variants={arrow} className="flex">
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </motion.span>
            </motion.a>
            <motion.a
              href="/aeronaves"
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="sky-button sky-button-secondary sky-button-secondary-on-dark landing-action w-full sm:w-auto"
            >
              Ver aeronaves
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
