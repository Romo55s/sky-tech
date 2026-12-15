"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export type Gallery1Project = {
  title: string;
  scope: string;
  photo: string;
  width: number;
  height: number;
  alt: string;
  span: string;
  frame: string;
};

const defaultProjects: Gallery1Project[] = [
  {
    title: "Leonardo AW109",
    scope: "Echo · Grand · GrandNew",
    photo: "/skytech/service-aircraft-maintenance.webp",
    width: 960,
    height: 1280,
    alt: "Helicóptero AW109 dentro de un hangar de mantenimiento",
    span: "col-span-2 lg:col-span-5",
    frame: "aspect-[4/3] lg:aspect-auto lg:h-[400px]",
  },
  {
    title: "Motores Pratt & Whitney",
    scope: "PW206C · PW207C · clase 3",
    photo: "/skytech/service-engine.webp",
    width: 960,
    height: 640,
    alt: "Motor aeronáutico durante una labor de mantenimiento",
    span: "col-span-1 lg:col-span-7",
    frame: "aspect-[3/4] lg:aspect-auto lg:h-[400px]",
  },
  {
    title: "Servicio en base",
    scope: "Helicopters Valley o base de la aeronave",
    photo: "/skytech/service-helipad.webp",
    width: 960,
    height: 1440,
    alt: "Helipuerto preparado para una operación de mantenimiento",
    span: "col-span-1 lg:col-span-4",
    frame: "aspect-[3/4] lg:aspect-auto lg:h-[300px]",
  },
  {
    title: "Inspección de helipuerto",
    scope: "Instalaciones y operación",
    photo: "/skytech/capability-helipad.webp",
    width: 960,
    height: 590,
    alt: "Helipuerto visto desde la plataforma",
    span: "col-span-2 lg:col-span-4",
    frame: "aspect-[4/3] lg:aspect-auto lg:h-[300px]",
  },
  {
    title: "Sistemas AW109",
    scope: "Inspección de aeronaves de ala rotativa",
    photo: "/skytech/capability-aircraft.webp",
    width: 960,
    height: 1216,
    alt: "Helicóptero AW109 en una plataforma de operación",
    span: "col-span-1 lg:col-span-4",
    frame: "aspect-[3/4] lg:aspect-auto lg:h-[300px]",
  },
  {
    title: "Personal especializado",
    scope: "Coordinación en tierra",
    photo: "/skytech/pexels-heli-ground-crew.webp",
    width: 960,
    height: 641,
    alt: "Personal de tierra coordinando una operación de helicóptero",
    span: "col-span-1 lg:col-span-7",
    frame: "aspect-[3/4] lg:aspect-auto lg:h-[400px]",
  },
  {
    title: "Trabajo de motor",
    scope: "Pratt & Whitney · clase 3",
    photo: "/skytech/capability-engine.webp",
    width: 960,
    height: 1440,
    alt: "Motor de helicóptero durante un trabajo de mantenimiento",
    span: "col-span-2 lg:col-span-5",
    frame: "aspect-[4/3] lg:aspect-auto lg:h-[400px]",
  },
];

const photoUrl = (path: string) => path;

type Rect = { x: number; y: number; w: number; h: number };
type Viewport = { w: number; h: number };

function stageBox(ratio: number, viewport: Viewport): Rect {
  const gutter = viewport.w < 640 ? 16 : viewport.w < 1024 ? 24 : 32;
  const top = 72;
  const bottom = viewport.w < 640 ? 132 : 112;
  const maxW = Math.min(viewport.w - gutter * 2, 1400);
  const maxH = Math.max(viewport.h - top - bottom, 160);
  let w = maxW;
  let h = w / ratio;
  if (h > maxH) {
    h = maxH;
    w = h * ratio;
  }
  return { x: (viewport.w - w) / 2, y: top + (maxH - h) / 2, w, h };
}

function zoomFrom(tile: Rect | null, box: Rect, reduce: boolean) {
  if (!tile || reduce) return { opacity: 0, scale: reduce ? 1 : 0.97 };
  const s = Math.max(tile.w / box.w, tile.h / box.h);
  const insetX = Math.max((box.w - tile.w / s) / 2, 0);
  const insetY = Math.max((box.h - tile.h / s) / 2, 0);
  return {
    opacity: 1,
    x: tile.x + tile.w / 2 - (box.x + box.w / 2),
    y: tile.y + tile.h / 2 - (box.y + box.h / 2),
    scale: s,
    clipPath: `inset(${insetY}px ${insetX}px ${insetY}px ${insetX}px round ${16 / s}px)`,
  };
}

type ZoomCustom = { tile: Rect | null; box: Rect; reduce: boolean };

const zoomVariants: Variants = {
  from: ({ tile, box, reduce }: ZoomCustom) => zoomFrom(tile, box, reduce),
  open: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    clipPath: "inset(0px 0px 0px 0px round 16px)",
    transition: { duration: 0.55, ease: EASE },
  },
  back: ({ tile, box, reduce }: ZoomCustom) => ({
    ...zoomFrom(tile, box, reduce),
    transition: { duration: 0.45, ease: EASE },
  }),
};

function viewOf(el: Element | null | undefined) {
  return el?.ownerDocument.defaultView ?? window;
}

function readRect(el: Element | null | undefined): Rect | null {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (r.bottom < 0 || r.top > viewOf(el).innerHeight || r.width === 0) {
    return null;
  }
  return { x: r.left, y: r.top, w: r.width, h: r.height };
}

type Gallery1Props = {
  projects?: Gallery1Project[];
  heading?: string;
  description?: string;
  sectionId?: string;
};

export default function Gallery1({
  projects = defaultProjects,
  heading = "Mantenimiento aeronáutico",
  description = "Imágenes de aeronaves AW109, motores Pratt & Whitney, helipuertos y equipos de operación.",
  sectionId,
}: Gallery1Props) {
  const id = useId();
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [openRect, setOpenRect] = useState<Rect | null>(null);
  const [closeRect, setCloseRect] = useState<Rect | null>(null);
  const [viewport, setViewport] = useState<Viewport>({ w: 1440, h: 900 });
  const [stepped, setStepped] = useState(false);
  const section = useRef<HTMLElement>(null);
  const frames = useRef<(HTMLDivElement | null)[]>([]);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const swipeStart = useRef<number | null>(null);
  const restoreTo = useRef<number | null>(null);

  const count = projects.length;

  const open = (index: number) => {
    const view = viewOf(section.current);
    setViewport({ w: view.innerWidth, h: view.innerHeight });
    setOpenRect(readRect(frames.current[index]));
    setCloseRect(null);
    setStepped(false);
    setActive(index);
    setIsOpen(true);
  };

  const close = useCallback(() => {
    setCloseRect(readRect(frames.current[active]));
    restoreTo.current = active;
    setIsOpen(false);
  }, [active]);

  const step = useCallback(
    (delta: number) => {
      setStepped(true);
      setActive((value) => (value + delta + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (isOpen) return;
    const index = restoreTo.current;
    if (index === null) return;
    restoreTo.current = null;
    buttons.current[index]?.focus({ preventScroll: true });
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const view = viewOf(section.current);
    const root = view.document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    closeButton.current?.focus({ preventScroll: true });
    const onResize = () =>
      setViewport({ w: view.innerWidth, h: view.innerHeight });
    view.addEventListener("resize", onResize);
    return () => {
      root.style.overflow = previous;
      view.removeEventListener("resize", onResize);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      } else if (event.key === "Tab" && dialog.current) {
        const focusable = Array.from(
          dialog.current.querySelectorAll<HTMLElement>("button"),
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const focused = dialog.current.ownerDocument.activeElement;
        if (event.shiftKey && (focused === first || !dialog.current.contains(focused))) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && (focused === last || !dialog.current.contains(focused))) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    const doc = section.current?.ownerDocument ?? document;
    doc.addEventListener("keydown", onKey);
    return () => doc.removeEventListener("keydown", onKey);
  }, [isOpen, close, step]);

  const current = projects[active]!;
  const box = stageBox(current.width / current.height, viewport);

  return (
    <section
      ref={section}
      aria-labelledby={id}
      id={sectionId}
      className="relative flex min-h-[var(--rb-section-min-h,100vh)] w-full flex-col justify-center overflow-hidden bg-white px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32 dark:bg-neutral-950"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-3xl"
        >
          <h2
            id={id}
            className="text-3xl font-medium leading-[1.08] tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl dark:text-white"
          >
            {heading}
          </h2>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
            {description}
          </p>
        </motion.div>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-16 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-12">
          {projects.map((project, index) => (
            <motion.li
              key={project.title}
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                ease: EASE,
                delay: Math.min(index % 3, 6) * 0.06,
              }}
              className={project.span}
            >
              <button
                ref={(node) => {
                  buttons.current[index] = node;
                }}
                type="button"
                onClick={() => open(index)}
                aria-haspopup="dialog"
                aria-label={`Ver ${project.title}: ${project.scope}`}
                className="group block w-full cursor-pointer rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-4 focus-visible:ring-offset-white dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950"
              >
                <div
                  ref={(node) => {
                    frames.current[index] = node;
                  }}
                  className={`relative w-full overflow-hidden rounded-2xl bg-neutral-100 dark:bg-neutral-800 ${project.frame}`}
                >
                  <img
                    src={photoUrl(project.photo)}
                    alt={project.alt}
                    width={project.width}
                    height={project.height}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="absolute inset-0 h-full w-full object-cover dark:brightness-90 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-neutral-950/[0.06] dark:ring-white/[0.08]" />
                </div>
                <span className="mt-3 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="text-sm font-medium text-neutral-950 sm:text-base dark:text-white">
                    {project.title}
                  </span>
                  <span className="text-sm tabular-nums text-neutral-500 dark:text-neutral-400">
                    {project.scope}
                  </span>
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      <AnimatePresence custom={{ tile: closeRect, box, reduce }}>
        {isOpen && (
          <motion.div
            key="lightbox"
            ref={dialog}
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            className="fixed inset-0 z-[100]"
            onPointerDown={(event) => {
              swipeStart.current =
                event.pointerType === "mouse" ? null : event.clientX;
            }}
            onPointerUp={(event) => {
              if (swipeStart.current === null) return;
              const dx = event.clientX - swipeStart.current;
              swipeStart.current = null;
              if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
            }}
          >
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              onClick={close}
              className="absolute inset-0 bg-white dark:bg-neutral-950"
            />

            <motion.div
              custom={{ tile: openRect, box, reduce }}
              variants={zoomVariants}
              initial="from"
              animate="open"
              exit="back"
              className="absolute overflow-hidden rounded-2xl bg-neutral-100 will-change-transform dark:bg-neutral-800"
              style={{
                left: box.x,
                top: box.y,
                width: box.w,
                height: box.h,
              }}
            >
              <motion.img
                key={current.photo}
                src={photoUrl(current.photo)}
                alt={current.alt}
                width={current.width}
                height={current.height}
                decoding="async"
                draggable={false}
                initial={stepped ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="absolute inset-0 h-full w-full object-cover dark:brightness-90"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.3, delay: 0.2 } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="pointer-events-none absolute inset-0 px-4 sm:px-6 lg:px-8"
            >
              <div className="mx-auto flex h-full w-full max-w-[1400px] flex-col justify-between">
                <div className="flex h-[72px] items-center justify-between">
                  <button
                    ref={closeButton}
                    type="button"
                    onClick={close}
                    aria-label="Cerrar galería"
                    className="pointer-events-auto inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-950 transition-colors duration-200 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-900 dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950"
                  >
                    <X className="h-5 w-5" strokeWidth={1.75} />
                  </button>
                </div>
                <div className="flex min-h-[112px] items-center justify-between gap-6 pb-2 max-sm:min-h-[132px]">
                  <div className="min-w-0">
                    <p className="truncate text-base font-medium tracking-tight text-neutral-950 sm:text-lg dark:text-white">
                      {current.title}
                    </p>
                    <p className="mt-0.5 text-sm tabular-nums text-neutral-500 dark:text-neutral-400">
                      {current.scope}
                    </p>
                  </div>
                  <div className="pointer-events-auto flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Foto anterior"
                      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-950 transition-colors duration-200 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-900 dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950"
                    >
                      <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Foto siguiente"
                      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-950 transition-colors duration-200 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-900 dark:focus-visible:ring-white dark:focus-visible:ring-offset-neutral-950"
                    >
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
