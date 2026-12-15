"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const photo = {
  src: "/skytech/pexels-heli-over-town.webp",
  alt: "Vista aérea de un helicóptero sobre una zona urbana",
};

const primary = "sky-button landing-action w-full shrink-0 whitespace-nowrap sm:w-auto";
const secondary = "sky-button sky-button-secondary landing-action w-full shrink-0 whitespace-nowrap sm:w-auto";

export default function Cta16() {
  const id = useId();
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="relative flex min-h-[var(--rb-section-min-h,100vh)] w-full items-center overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 dark:bg-neutral-950"
    >
      <div className="mx-auto grid w-full max-w-[1400px] gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100 lg:col-span-7 dark:bg-neutral-900"
        >
          <motion.img
            src={photo.src}
            alt={photo.alt}
            width={1400}
            height={1050}
            loading="lazy"
            decoding="async"
            initial={{ scale: reduce ? 1 : 1.08 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </motion.div>

        <div className="flex flex-col justify-center gap-6 lg:col-span-4 lg:col-start-9">
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.12 }}
          >
            <h2
              id={`${id}-heading`}
              className="text-3xl font-medium leading-[1.08] tracking-tight text-neutral-950 text-balance sm:text-4xl lg:text-5xl dark:text-white"
            >
              Planea tu proyecto con nuestro equipo.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.18 }}
          >
            <p className="max-w-md text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
              Revisamos documentos, condiciones del sitio y requisitos operativos antes de recomendar una ruta.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="/contacto" className={primary}>
                Hablar con el equipo
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <a href="/aeronaves" className={secondary}>
                Ver aeronaves
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
