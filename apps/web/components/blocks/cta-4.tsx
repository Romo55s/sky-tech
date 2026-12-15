"use client";

import { useId, useRef } from "react";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const LOOP_COPIES = 6;
const LOOP_DISTANCE = 100 / LOOP_COPIES;

export default function Cta4() {
  const id = useId();
  const reduce = useReducedMotion();
  const paused = useRef(false);
  const progress = useMotionValue(0);
  const x = useTransform(progress, (v) => `${-v}%`);

  useAnimationFrame((_, delta) => {
    if (reduce || paused.current) return;
    const next = progress.get() + (LOOP_DISTANCE / 40) * (Math.min(delta, 64) / 1000);
    progress.set(next >= LOOP_DISTANCE ? next - LOOP_DISTANCE : next);
  });

  const images = [
    { id: 1, url: "/skytech/pexels-heli-blue-pad.webp", alt: "Helicóptero azul en helipuerto" },
    { id: 2, url: "/skytech/pexels-heli-clear-pad.jpg", alt: "Helicóptero en una plataforma de aterrizaje" },
    { id: 3, url: "/skytech/pexels-heli-crew-arrival.webp", alt: "Personal junto a un helicóptero antes de la operación" },
    { id: 4, url: "/skytech/pexels-heli-crew-hover.webp", alt: "Helicóptero en vuelo bajo con personal en tierra" },
  ];

  const duplicatedImages = Array.from({ length: LOOP_COPIES }, () => images).flat();

  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.6, ease: EASE, delay },
  });

  return (
    <section
      aria-labelledby={id}
      className="relative flex min-h-[var(--rb-section-min-h,100vh)] w-full flex-col items-center justify-center overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 dark:bg-neutral-950"
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-center">
        <div className="text-center">
          <motion.h2
            id={id}
            {...reveal(0)}
            className="text-4xl font-medium leading-[1.04] tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl xl:text-7xl dark:text-white"
          >
            Una decisión técnica, acompañada de principio a fin
          </motion.h2>

          <motion.p
            {...reveal(0.06)}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400"
          >
            Cuéntanos qué variante operas y qué necesitas revisar. Te orientamos sobre los siguientes pasos.
          </motion.p>

          <motion.div {...reveal(0.12)} className="mt-10 flex justify-center">
            <a
              href="/contacto"
              className="sky-button landing-action sky-button-with-icon"
            >
              Habla con Sky Tech
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1651e0] transition-transform duration-200 group-hover:translate-x-0.5 dark:bg-neutral-950 dark:text-white">
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </span>
            </a>
          </motion.div>
        </div>
      </div>

      <div
        className="-mx-4 mt-16 w-[calc(100%+2rem)] overflow-x-clip pt-12 sm:-mx-6 sm:mt-20 sm:w-[calc(100%+3rem)] lg:-mx-8 lg:w-[calc(100%+4rem)]"
        onPointerEnter={() => { paused.current = true; }}
        onPointerLeave={() => { paused.current = false; }}
        onFocusCapture={() => { paused.current = true; }}
        onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) paused.current = false; }}
      >
        <motion.ul
          className="flex w-max"
          style={{ x, willChange: "transform" }}
        >
          {duplicatedImages.map((image, index) => (
            <li
              key={`${image.id}-${index}`}
              aria-hidden={index >= images.length || undefined}
              className={`shrink-0 pr-4 sm:pr-6 md:pr-8 ${
                index % 2 === 1 ? "-mt-8 sm:-mt-10 md:-mt-12 lg:-mt-16" : ""
              }`}
            >
              <div className="h-44 w-32 overflow-hidden rounded-2xl bg-neutral-100 sm:h-48 sm:w-36 md:h-56 md:w-44 lg:h-64 lg:w-48 dark:bg-neutral-800">
                <img
                  src={image.url}
                  alt={index < images.length ? image.alt : ""}
                  width={400}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                  onError={(event) => {
                    const image = event.currentTarget;
                    if (image.dataset.fallback) return;
                    image.dataset.fallback = "true";
                    image.alt = index < images.length ? "Helicóptero en plataforma de aterrizaje" : "";
                    image.src = "/skytech/pexels-heli-pad.webp";
                  }}
                />
              </div>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
