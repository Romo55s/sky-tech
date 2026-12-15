"use client";

import { ArrowUpRight, Plane, Wrench } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const services = [
  {
    href: "/mantenimiento",
    title: "Mantenimiento aeronáutico",
    description:
      "Servicio técnico para helicópteros AW109 y motores Pratt & Whitney.",
    action: "Conocer mantenimiento",
    image: "/skytech/pexels-heli-service-hangar.jpg",
    alt: "Helicóptero dentro de un hangar de servicio",
    icon: Wrench,
    layout: "lg:col-span-7",
  },
  {
    href: "/aeronaves",
    title: "Aeronaves AW109",
    description:
      "Explora las variantes Echo, Grand y GrandNew de esta familia de helicópteros.",
    action: "Ver aeronaves",
    image: "/skytech/pexels-heli-flight.webp",
    alt: "Helicóptero ligero AW109 en vuelo",
    icon: Plane,
    layout: "lg:col-span-5",
  },
];

export function Features5() {
  const reduce = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden bg-[#f2f5f8] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-3xl"
        >
          <h2 className="text-balance text-3xl font-medium leading-[1.08] tracking-tight text-[#0d131a] sm:text-4xl lg:text-5xl">
            Explora otros servicios
          </h2>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-[#526477] sm:text-lg">
            Además de la gestoría, conoce las opciones de mantenimiento y la familia AW109.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:mt-12 lg:grid-cols-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.a
                key={service.href}
                href={service.href}
                initial={{ opacity: 0, y: reduce ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={reduce ? undefined : { y: -5 }}
                whileTap={reduce ? undefined : { scale: 0.99 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, ease: EASE, delay: index * 0.08 }}
                className={`group relative isolate flex min-h-[360px] flex-col overflow-hidden rounded-[28px] bg-[#0d1b32] text-white shadow-[0_18px_50px_rgba(13,27,50,0.16)] outline-none focus-visible:ring-4 focus-visible:ring-[#1651e0] focus-visible:ring-offset-4 sm:min-h-[400px] lg:min-h-[460px] lg:flex-row ${service.layout}`}
              >
                <span className="relative block h-[190px] w-full shrink-0 overflow-hidden sm:h-[220px] lg:absolute lg:inset-0 lg:h-full">
                  <img
                    src={service.image}
                    alt={service.alt}
                    width={1600}
                    height={1067}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover ${reduce ? "" : "transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105"}`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 hidden bg-gradient-to-t from-[#07111f] via-[#07111f]/55 to-[#07111f]/5 lg:block"
                  />
                </span>
                {!reduce && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#1651e0]/40 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                )}

                <span className="relative z-10 flex w-full flex-1 flex-col justify-between bg-[#0d1b32] p-6 sm:p-8 lg:bg-transparent lg:p-10">
                  <span className="flex items-start justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/25 bg-white/10 text-white backdrop-blur-sm sm:h-14 sm:w-14">
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-colors group-hover:border-white group-hover:bg-white group-hover:text-[#1651e0]">
                      <ArrowUpRight className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                  </span>

                  <span className="block max-w-xl">
                    <h3 className="block text-balance text-2xl font-medium leading-tight tracking-tight text-white drop-shadow-sm sm:text-3xl lg:text-4xl">
                      {service.title}
                    </h3>
                    <span className="mt-3 block max-w-lg text-pretty text-sm leading-relaxed text-white/80 sm:text-base">
                      {service.description}
                    </span>
                    <span className="sky-button sky-button-with-icon landing-action mt-6 group-hover:border-white group-hover:bg-white group-hover:text-[#1651e0]">
                      {service.action}
                      <span className="group-hover:bg-[#1651e0] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </span>
                  </span>
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features5;
