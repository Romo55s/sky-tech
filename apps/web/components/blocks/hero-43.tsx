"use client";

import { useId } from "react";
import { ArrowRight } from "lucide-react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const photo = {
  src: "/skytech/feature-fleet-mro.webp",
  alt: "Helicópteros dentro de un hangar de mantenimiento aeronáutico",
};

const primary = "sky-button landing-action w-full sm:w-auto";

export default function Hero43() {
  const id = useId();
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: EASE, delay },
  });

  return (
    <section
      aria-labelledby={id}
      className="relative flex w-full min-h-screen flex-col overflow-hidden bg-white lg:flex-row lg:items-center dark:bg-neutral-950"
    >
      <MotionConfig reducedMotion="user">
        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 pb-12 pt-24 sm:px-6 sm:pt-28 lg:grid lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-24">
          <div className="lg:col-span-5">
            <motion.h1
              id={id}
              {...rise(0)}
              className="text-balance text-4xl font-medium leading-[1.04] tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl xl:text-7xl dark:text-white"
            >
              Atención para cada vuelo.
            </motion.h1>
            <motion.p
              {...rise(0.06)}
              className="mt-6 max-w-md text-pretty text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400"
            >
              Servicio para la familia Leonardo AW109 y motores Pratt & Whitney PW206C/PW207C, coordinado según los requerimientos de cada aeronave.
            </motion.p>
            <motion.div {...rise(0.12)} className="mt-8">
              <a href="/contacto" className={`${primary} cursor-pointer`}>
                Hablar con un especialista
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          className="relative h-[440px] w-full overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_38%)] sm:h-[520px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[56%] lg:[mask-image:linear-gradient(to_right,transparent,black_40%)]"
        >
          <motion.img
            src={photo.src}
            alt={photo.alt}
            width={1600}
            height={2400}
            loading="eager"
            decoding="async"
            draggable={false}
            initial={{ scale: 1 }}
            animate={{ scale: reduce ? 1 : 1.035 }}
            transition={{ duration: 9, ease: EASE, delay: 0.1 }}
            className="absolute inset-0 h-full w-full origin-[60%_80%] object-cover object-[62%_82%] dark:brightness-[0.72] dark:saturate-[0.85]"
          />
        </motion.div>
      </MotionConfig>
    </section>
  );
}
