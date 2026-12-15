"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Hero16Props = {
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  actionLabel?: string;
  actionHref?: string;
};

export function Hero16({
  title = "Conocimiento técnico que respalda cada operación.",
  description = "Somos un equipo especializado en mantenimiento de helicópteros AW109, motores Pratt & Whitney y gestión aeronáutica.",
  image = "/skytech/company-helipad-upscaled.webp",
  imageAlt = "Vista aérea de un helipuerto y su hangar",
  actionLabel = "Conoce Sky Tech",
  actionHref = "/contacto",
}: Hero16Props) {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-screen w-full flex-col justify-end overflow-hidden bg-neutral-950 px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <motion.img
        src={image}
        alt={imageAlt}
        width={2000}
        height={1300}
        fetchPriority="high"
        initial={{ scale: reduce ? 1 : 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: reduce ? 0 : 1.2, ease: EASE }}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/35 to-neutral-950/10" />
      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        <motion.h1
          initial={{ opacity: 0, y: reduce ? 0 : 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="max-w-5xl text-balance text-5xl font-medium leading-[0.98] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE, delay: 0.08 }}
          className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/85 sm:text-lg"
        >
          {description}
        </motion.p>
        <motion.a
          href={actionHref}
          initial={{ opacity: 0, y: reduce ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.16 }}
          className="sky-button landing-action mt-8"
        >
          {actionLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </motion.a>
      </div>
    </section>
  );
}

export default Hero16;
