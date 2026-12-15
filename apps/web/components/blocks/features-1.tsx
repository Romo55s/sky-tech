"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Plane,
  Wrench,
  Cog,
  Gauge,
  MapPin,
  Navigation,
  Moon,
  Compass,
} from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Features1() {
  const reduce = useReducedMotion();

  const features = [
    {
      icon: Plane,
      title: "Leonardo AW109",
      description: "Servicio para las variantes Echo, Grand y GrandNew.",
    },
    {
      icon: Wrench,
      title: "Helicópteros · clase 2",
      description: "Categoría de helicópteros según su peso máximo de despegue.",
    },
    {
      icon: Cog,
      title: "Motor PW206C",
      description: "Clase 3 identifica motores de turbina.",
    },
    {
      icon: Gauge,
      title: "Motor PW207C",
      description: "Motores de turbina para variantes AW109 compatibles.",
    },
    {
      icon: MapPin,
      title: "Helicopters Valley",
      description: "Servicio en nuestra base de operaciones en Bosque Real.",
    },
    {
      icon: Navigation,
      title: "Atención fuera de base",
      description: "Coordinación del servicio en la ubicación de la aeronave.",
    },
    {
      icon: Moon,
      title: "Turno nocturno",
      description: "Coordinamos los requerimientos propios de la operación.",
    },
    {
      icon: Compass,
      title: "Vuelo instrumental",
      description: "Consideraciones de mantenimiento para operación IFR.",
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 dark:bg-neutral-950">
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-3xl"
        >
          <h2 className="text-balance text-3xl font-medium leading-[1.08] tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl dark:text-white">
            Alcance de servicio
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
            Cobertura para el AW109 y los motores PW206C y PW207C, según el alcance de cada aeronave.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 sm:mt-16 sm:gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.6,
                  ease: EASE,
                  delay: Math.min(index, 6) * 0.06,
                }}
                className="flex flex-col"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
                    <Icon
                      className="h-5 w-5 text-neutral-950 dark:text-white"
                      strokeWidth={1.75}
                    />
                  </span>
                  <h3 className="text-base font-medium tracking-tight text-neutral-950 sm:text-lg dark:text-white">
                    {feature.title}
                  </h3>
                </div>

                <p className="mt-3 max-w-[24ch] text-balance text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-400">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features1;
