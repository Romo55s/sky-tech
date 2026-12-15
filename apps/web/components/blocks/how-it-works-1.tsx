"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const items = [
  {
    title: "Gestoría de aeronaves",
    description: "Trámites administrativos y asesoría para procesos de compra y venta.",
    image1: "/skytech/capability-gestoria.webp",
    image2: "/skytech/pexels-heli-preflight.webp",
    alt1: "Base de operación aeronáutica",
    alt2: "Helicóptero listo para una operación desde el hangar",
  },
  {
    title: "Gestión de helipuertos",
    description: "Viabilidad, estudios de trayectorias, regularización e inspecciones técnicas.",
    image1: "/skytech/capability-helipad.webp",
    image2: "/skytech/pexels-heli-ground-crew.webp",
    alt1: "Plataforma de helipuerto preparada para operar",
    alt2: "Personal de tierra coordina un helicóptero durante una operación",
  },
  {
    title: "Manuales y operación",
    description: "Manuales de operación, protocolos SEI e inspecciones físicas y documentales.",
    image1: "/skytech/operations-helipad.webp",
    image2: "/skytech/pexels-heli-cockpit-crew.webp",
    alt1: "Helipuerto en una zona elevada",
    alt2: "Tripulación revisando la cabina antes de un vuelo",
  },
];

export function HowItWorks1() {
  const [currentIndex, setCurrentIndex] = useState(items.length);
  const [snapToLoop, setSnapToLoop] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [itemWidth, setItemWidth] = useState(400);
  const [gap, setGap] = useState(124);
  const [isMobile, setIsMobile] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        if (containerWidth < 640) {
          setItemWidth(containerWidth - 32);
          setGap(24);
          setIsMobile(true);
        } else if (containerWidth < 1024) {
          setItemWidth(Math.min(380, containerWidth * 0.45));
          setGap(124);
          setIsMobile(false);
        } else {
          setItemWidth(Math.min(420, containerWidth * 0.32));
          setGap(124);
          setIsMobile(false);
        }
      }
    };

    const resizeObserver = new ResizeObserver(updateWidth);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }
    updateWidth();

    return () => resizeObserver.disconnect();
  }, []);

  const loopItems = [...items, ...items, ...items];
  const activeIndex = currentIndex % items.length;
  const handlePrev = () => setCurrentIndex((prev) => prev - 1);
  const handleNext = () => setCurrentIndex((prev) => prev + 1);

  const finishTrackAnimation = () => {
    if (currentIndex === items.length - 1) {
      setSnapToLoop(true);
      setCurrentIndex(items.length * 2 - 1);
    } else if (currentIndex === items.length * 2) {
      setSnapToLoop(true);
      setCurrentIndex(items.length);
    } else if (snapToLoop) {
      setSnapToLoop(false);
    }
  };

  const navButton = (enabled: boolean) =>
    `flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950 ${
      enabled
        ? "cursor-pointer bg-[#edf3ff] text-[#1651e0] hover:bg-[#dce8ff] active:scale-[0.96] dark:bg-[#13264f] dark:text-[#a9c2ff] dark:hover:bg-[#1a3266]"
        : "cursor-not-allowed bg-transparent text-neutral-300 dark:text-neutral-700"
    }`;

  return (
    <section
      className="relative w-full overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 dark:bg-neutral-950"
      id="gestoria-servicios"
      aria-label="Etapas de los servicios de gestoría"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex max-w-3xl flex-col items-start"
        >
          <h2 className="max-w-xl text-balance text-3xl font-medium leading-[1.08] tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl dark:text-white">
            De la evaluación a la operación.
          </h2>
          <a
            href="/contacto"
            className="sky-button landing-action mt-8"
          >
            Explorar gestoría
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>

        <div
          ref={containerRef}
          className="mt-12 mr-[calc(50%-50vw)] overflow-hidden sm:mt-16"
          role="region"
          aria-label="Carrusel de servicios de gestoría"
        >
          <motion.div
            className="flex"
            animate={{ x: -(currentIndex * (itemWidth + gap)) }}
            transition={
              reduce || snapToLoop
                ? { duration: 0 }
                : { type: "spring", stiffness: 300, damping: 30 }
            }
            onAnimationComplete={finishTrackAnimation}
            style={{ gap }}
          >
            {loopItems.map((item, idx) => (
              <motion.article
                key={`${item.title}-${idx}`}
                className="flex-shrink-0"
                style={{ width: itemWidth }}
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, ease: EASE, delay: idx * 0.06 }}
                aria-label={`Servicio: ${item.title}`}
                aria-hidden={idx < items.length || idx >= items.length * 2}
              >
                <div className="flex flex-col">
                  <h3 className="flex items-center gap-3 text-lg font-medium leading-tight tracking-tight text-neutral-950 sm:text-xl dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:min-h-[3.25em] sm:text-base dark:text-neutral-400">
                    {item.description}
                  </p>

                  <div
                    className="relative mt-6"
                    style={{ height: itemWidth * (isMobile ? 1.1 : 1.15) }}
                  >
                    <div
                      className="absolute left-0 top-0 overflow-hidden rounded-2xl bg-neutral-100 dark:bg-neutral-900"
                      style={{
                        height: itemWidth * 0.75,
                        width: isMobile ? itemWidth : itemWidth + 100,
                      }}
                    >
                      <img
                        src={item.image1}
                        alt={item.alt1}
                        width={1000}
                        height={750}
                        className="h-full w-full object-cover dark:brightness-[0.85]"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>

                    <div
                      className="absolute overflow-hidden rounded-2xl bg-neutral-100 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.18)] dark:bg-neutral-900 dark:shadow-none dark:ring-1 dark:ring-white/10"
                      style={{
                        width: itemWidth * 0.65,
                        height: itemWidth * 0.65,
                        top: itemWidth * 0.375,
                        left: (isMobile ? itemWidth : itemWidth + 100) / 2,
                        transform: "translateX(-50%)",
                      }}
                    >
                      <img
                        src={item.image2}
                        alt={item.alt2}
                        width={800}
                        height={800}
                        className="h-full w-full object-cover dark:brightness-[0.85]"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>

        <nav
          className="mt-2 flex items-center justify-center gap-2"
          aria-label="Navegación del carrusel"
        >
          <button
            type="button"
            onClick={handlePrev}
            className={navButton(true)}
            aria-label="Etapa anterior"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
          </button>

          <div
            className="flex h-10 items-center justify-center gap-1 rounded-full bg-neutral-100 px-2 dark:bg-neutral-900"
            aria-label="Indicadores de etapa"
          >
            {items.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setCurrentIndex(items.length + idx)}
                aria-current={idx === activeIndex ? "step" : undefined}
                aria-label={`Ver etapa ${idx + 1}`}
                className="group flex min-h-11 min-w-10 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-white"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? "h-2 w-2 bg-[#1651e0] dark:bg-[#83a7ff]"
                      : "h-1.5 w-1.5 bg-neutral-400 group-hover:bg-neutral-500 dark:bg-neutral-600 dark:group-hover:bg-neutral-500"
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className={navButton(true)}
            aria-label="Etapa siguiente"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </nav>
      </div>
    </section>
  );
}

export default HowItWorks1;
