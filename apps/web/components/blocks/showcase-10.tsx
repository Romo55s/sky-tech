"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Aircraft = { name: string; family: string; summary: string; focus: string; image: string; alt: string; image2: string; alt2: string };
const aircraft: Aircraft[] = [
  { name: "AW109 Echo", family: "Leonardo · biturbina", summary: "Una plataforma versátil para misiones que requieren velocidad, capacidad multimisión y una operación cuidadosamente planificada.", focus: "Especialidad de mantenimiento", image: "/skytech/pexels-heli-flight.webp", alt: "Helicóptero ligero en vuelo", image2: "/skytech/pexels-heli-pad.webp", alt2: "Helicóptero en plataforma de aterrizaje" },
  { name: "AW109 Grand", family: "Leonardo · cabina ampliada", summary: "Conoce el alcance de servicio disponible para esta variante y coordina la atención según la configuración de tu aeronave.", focus: "Mantenimiento clase 2", image: "/skytech/pexels-heli-desert-flight.webp", alt: "Helicóptero volando sobre terreno abierto", image2: "/skytech/pexels-heli-landing.webp", alt2: "Helicóptero acercándose a un sitio de aterrizaje" },
  { name: "AW109 GrandNew", family: "Leonardo · aviónica avanzada", summary: "Una variante de la familia AW109 para la que Sky Tech ofrece mantenimiento especializado. El alcance se define para cada aeronave.", focus: "Asesoría técnica", image: "/skytech/pexels-heli-aerial-pad.webp", alt: "Vista aérea de un helipuerto", image2: "/skytech/pexels-heli-sunset.webp", alt2: "Silueta de un helicóptero en vuelo al atardecer" },
];
const columns = "lg:grid-cols-[minmax(0,2.4fr)_minmax(0,1fr)_minmax(0,1.1fr)_40px]";

export default function Showcase10() {
  const id = useId();
  const reduce = useReducedMotion() ?? false;
  const [open, setOpen] = useState<number | null>(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null;
    if (event.key === "ArrowDown") next = (index + 1) % aircraft.length;
    if (event.key === "ArrowUp") next = (index + aircraft.length - 1) % aircraft.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = aircraft.length - 1;
    if (next === null) return;
    event.preventDefault(); refs.current[next]?.focus();
  };

  return <section aria-labelledby={`${id}-title`} className="flex w-full items-start bg-neutral-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
    <MotionConfig reducedMotion="user"><div className="mx-auto w-full max-w-[1400px]">
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6, ease: EASE }} className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl"><h2 id={`${id}-title`} className="text-balance text-3xl font-medium leading-[1.08] tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl">Una familia, tres variantes.</h2><p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-neutral-600 sm:text-lg">Compara sus perfiles y revisa qué servicios corresponden a cada modelo.</p></div>
        <a href="/contacto" className="sky-button landing-action w-full sm:w-auto">Hablar con un especialista <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
      </motion.div>
      <ul className="flex flex-col gap-2">{aircraft.map((item, index) => { const active = open === index; const head = `${id}-head-${index}`; const panel = `${id}-panel-${index}`; return <motion.li key={item.name} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .5, ease: EASE, delay: index * .06 }} className={`rounded-[24px] transition-colors ${active ? "bg-white shadow-[0_8px_30px_rgb(12_35_57/0.06)]" : "bg-white/60 hover:bg-white"}`}>
        <h3><button ref={node => { refs.current[index] = node }} id={head} type="button" aria-expanded={active} aria-controls={panel} onClick={() => setOpen(active ? null : index)} onKeyDown={event => onKey(event,index)} className={`grid w-full grid-cols-[minmax(0,1fr)_40px] items-center gap-x-6 rounded-[24px] py-4 pl-5 pr-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1651e0] sm:pl-6 ${columns}`}>
          <span className="flex min-w-0 flex-col gap-1 lg:contents"><span className="truncate text-lg font-medium tracking-tight text-neutral-950 sm:text-xl">{item.name}</span><span className="text-sm text-neutral-600 lg:text-base">{item.family}</span><span className="hidden text-sm text-neutral-600 lg:block">{item.focus}</span></span>
          <span aria-hidden="true" className="col-start-2 row-start-1 grid h-11 w-11 place-items-center rounded-xl bg-neutral-100 text-neutral-950 lg:col-start-auto lg:row-start-auto"><motion.span animate={{ rotate: active ? 45 : 0 }} transition={{ duration: .3, ease: EASE }}><Plus className="h-4 w-4" /></motion.span></span>
        </button></h3>
        <motion.div id={panel} role="region" aria-labelledby={head} aria-hidden={!active} inert={!active} initial={false} animate={{ height: active ? "auto" : 0 }} transition={{ duration: reduce ? 0 : .5, ease: EASE }} className="overflow-hidden"><div className="grid gap-5 px-5 pb-6 pt-1 sm:px-6 lg:grid-cols-[minmax(0,1fr)_1.5fr] lg:items-center"><motion.p initial={false} animate={{ opacity: active ? 1 : 0 }} className="max-w-lg text-pretty text-sm leading-relaxed text-neutral-600 sm:text-base">{item.summary}</motion.p><div className="grid grid-cols-2 gap-2">{[[item.image,item.alt],[item.image2,item.alt2]].map(([src,alt], shot) => <motion.div key={src} initial={false} animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 1.03 }} transition={{ duration: .45, delay: active ? shot * .06 : 0 }} className="relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[3/2]"><img src={src} alt={alt} width={800} height={600} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" /></motion.div>)}</div></div></motion.div>
      </motion.li>})}</ul>
    </div></MotionConfig>
  </section>;
}
