"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const TILT = 58;
const DEPTH = 2200;
const DROP = 96;

const primary = "sky-button landing-action w-full sm:w-auto";
const secondary = "sky-button sky-button-secondary landing-action w-full sm:w-auto";

const DAYS = 100;
const at = (day: number) => `${(day / DAYS) * 100}%`;

const phases = [
  { label: "Aeronaves", start: 0 },
  { label: "Helipuertos", start: 35 },
  { label: "Operación", start: 70 },
];

const lanes = [
  { name: "Trámites administrativos de aeronaves", start: 1, end: 31 },
  { name: "Asesoría para compra y venta", start: 4, end: 38 },
  { name: "Viabilidad y uso de suelo", start: 34, end: 65 },
  { name: "Obstáculos y superficies limitadoras", start: 37, end: 74 },
  { name: "Regularización y permisos aeronáuticos", start: 46, end: 88 },
  { name: "Manuales y protocolos SEI", start: 65, end: 98 },
];

function useLive(ref: RefObject<HTMLElement | null>) {
  const [live, setLive] = useState(false);
  useEffect(() => {
    const node = ref.current;
    const doc = node?.ownerDocument;
    const view = doc?.defaultView;
    if (!node || !doc || !view) return;
    let visible = false;
    const update = () => setLive(visible && !doc.hidden);
    const observer = new view.IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        update();
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    doc.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      doc.removeEventListener("visibilitychange", update);
    };
  }, [ref]);
  return live;
}

function Lane({ lane, active, reduce }: { lane: (typeof lanes)[number]; active: boolean; reduce: boolean }) {
  return (
    <div className="relative min-h-[60px] flex-1 sm:min-h-[72px] lg:min-h-[84px]">
      <div
        className="absolute top-1/2 h-11 -translate-y-1/2 sm:h-14 lg:h-16"
        style={{ left: at(lane.start), width: at(lane.end - lane.start) }}
      >
        <div className="relative flex h-full items-center overflow-hidden rounded-[14px] bg-neutral-100 px-3 sm:rounded-[16px] sm:px-5 lg:rounded-[18px] lg:px-6 dark:bg-neutral-800">
          <motion.span
            initial={false}
            animate={reduce || !active ? { opacity: 0.2 } : { opacity: [0.15, 0.7, 0.15] }}
            transition={reduce || !active ? { duration: 0 } : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#1651e0]/25 to-transparent"
          />
          <span className="relative min-w-0 flex-1 truncate text-[17px] font-medium tracking-tight text-neutral-950 sm:text-[21px] lg:text-[24px] dark:text-white">
            {lane.name}
          </span>
        </div>
      </div>
    </div>
  );
}

function Floor({ active, reduce }: { active: boolean; reduce: boolean }) {
  return (
    <div className="relative flex h-full flex-col bg-white dark:bg-neutral-950">
      <div className="relative h-14 shrink-0 border-b border-neutral-200 sm:h-16 lg:h-20 dark:border-neutral-800">
        {phases.map((phase) => (
          <span
            key={phase.label}
            className="absolute top-1/2 -translate-y-1/2 pl-4 text-[17px] text-neutral-500 sm:pl-5 sm:text-[21px] lg:pl-6 lg:text-[24px] dark:text-neutral-400"
            style={{ left: at(phase.start) }}
          >
            {phase.label}
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0">
        {phases.slice(1).map((phase) => (
          <span
            key={phase.label}
            className="absolute inset-y-0 w-[2px] bg-neutral-100 dark:bg-neutral-800/80"
            style={{ left: at(phase.start) }}
          />
        ))}
      </div>
      <div className="relative flex flex-1 flex-col pb-8 pt-2">
        {lanes.map((lane) => (
          <Lane key={lane.name} lane={lane} active={active} reduce={reduce} />
        ))}
      </div>
    </div>
  );
}

export default function Hero36() {
  const id = useId();
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const live = useLive(stageRef);
  const [plane, setPlane] = useState(1000);

  useLayoutEffect(() => {
    const node = stageRef.current;
    const view = node?.ownerDocument.defaultView;
    if (!node || !view) return;
    const tilt = (TILT * Math.PI) / 180;
    const measure = () => {
      const reach = node.getBoundingClientRect().height + DROP;
      setPlane(Math.round((reach - 12) / (Math.cos(tilt) + (12 * Math.sin(tilt)) / DEPTH)));
    };
    measure();
    const observer = new view.ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const rise = (index: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: EASE, delay: index * 0.06 },
  });

  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="relative flex min-h-screen w-full flex-col overflow-hidden bg-white dark:bg-neutral-950"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 pt-20 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.h1
            {...rise(0)}
            id={`${id}-heading`}
            className="text-balance text-4xl font-medium leading-[1.04] tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl xl:text-7xl dark:text-white"
          >
            Gestoría para aeronaves y helipuertos.
          </motion.h1>
          <motion.p
            {...rise(1)}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400"
          >
            Gestión de aeronaves y helipuertos, con acompañamiento en trámites, documentación y operación.
          </motion.p>
          <motion.div {...rise(2)} className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href="/contacto" className={primary}>
              Iniciar consulta
            </a>
            <a href="#gestoria-servicios" className={secondary}>
              Ver servicios
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.75} />
            </a>
          </motion.div>
        </div>
      </div>

      <div
        ref={stageRef}
        aria-hidden="true"
        className="relative mt-6 min-h-[420px] w-full flex-1 [mask-image:linear-gradient(to_bottom,transparent,black_45%)] [perspective-origin:50%_0%] [perspective:2200px]"
      >
        <motion.div
          initial={{ opacity: 0, rotateX: reduce ? TILT : 72, y: reduce ? 0 : 60 }}
          animate={{ opacity: 1, rotateX: TILT, y: 0 }}
          transition={{
            duration: reduce ? 0 : 1.6,
            ease: [0.25, 1, 0.4, 1],
            delay: reduce ? 0 : 0.2,
            opacity: { duration: reduce ? 0 : 0.5, ease: "easeOut", delay: reduce ? 0 : 0.2 },
          }}
          style={{ height: plane, bottom: -DROP, transformOrigin: "50% 100%" }}
          className="absolute left-1/2 -ml-[600px] w-[1200px] sm:-ml-[850px] sm:w-[1700px] lg:-ml-[1100px] lg:w-[2200px]"
        >
          <Floor active={live} reduce={Boolean(reduce)} />
        </motion.div>
      </div>
    </section>
  );
}
