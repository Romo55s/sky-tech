"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import { ArrowRight } from "lucide-react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const INTERVAL = 5000;
const GAP = 8;

type Slat = {
  title: string;
  line?: string;
  image: string;
  alt: string;
  focus: string;
};

export type Hero40Panel = Omit<Slat, "focus"> & { focus?: string };

type Hero40Props = {
  title: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
  panels: Hero40Panel[];
};

const primary = "sky-button landing-action w-full sm:w-auto";
const secondary = "sky-button sky-button-secondary landing-action w-full sm:w-auto";

export default function Hero40({
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  panels,
}: Hero40Props) {
  const id = useId();
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const [vertical, setVertical] = useState(false);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const count = panels.length;

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const doc = node.ownerDocument;
    const win = doc.defaultView ?? window;
    const measure = () => setBox({ w: node.clientWidth, h: node.clientHeight });
    measure();
    const resize = new win.ResizeObserver(measure);
    resize.observe(node);
    const query = win.matchMedia("(max-width: 1023px)");
    const onQuery = () => setVertical(query.matches);
    onQuery();
    query.addEventListener("change", onQuery);
    const observer = new win.IntersectionObserver(
      ([entry]) => setVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.2 },
    );
    observer.observe(node);
    const onVisibility = () => setHidden(doc.hidden);
    onVisibility();
    doc.addEventListener("visibilitychange", onVisibility);
    return () => {
      resize.disconnect();
      query.removeEventListener("change", onQuery);
      observer.disconnect();
      doc.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (reduce || hovered || focused || !visible || hidden) return;
    const timer = window.setTimeout(
      () => setActive((value) => (value + 1) % count),
      INTERVAL,
    );
    return () => window.clearTimeout(timer);
  }, [active, reduce, hovered, focused, visible, hidden, count]);

  const span = box ? (vertical ? box.h : box.w) : 0;
  const closed = vertical ? 56 : Math.round(Math.min(92, Math.max(72, span * 0.13)));
  const open = Math.max(0, span - (count - 1) * (closed + GAP));
  const lengths = panels.map((_, index) => (index === active ? open : closed));
  const offsets = lengths.map((_, index) =>
    lengths.slice(0, index).reduce((sum, length) => sum + length + GAP, 0),
  );
  const radius = vertical ? 20 : 24;
  const slide = { duration: reduce ? 0 : 0.7, ease: EASE };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const forward = vertical ? "ArrowDown" : "ArrowRight";
    const back = vertical ? "ArrowUp" : "ArrowLeft";
    if (event.key !== forward && event.key !== back) return;
    event.preventDefault();
    const next = (index + (event.key === forward ? 1 : -1) + count) % count;
    buttons.current[next]?.focus();
  };

  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget;
    if (!next || !event.currentTarget.contains(next as Node)) setFocused(false);
  };

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: EASE, delay },
  });

  return (
    <section
      aria-labelledby={id}
      className="relative flex w-full min-h-screen items-center overflow-hidden bg-white dark:bg-neutral-950"
    >
      <MotionConfig reducedMotion="user">
        <div className="mx-auto grid w-full max-w-[1400px] gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-8">
          <div className="lg:col-span-5">
            <motion.h1
              id={id}
              {...rise(0)}
              className="text-balance text-4xl font-medium leading-[1.04] tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl xl:text-7xl dark:text-white"
            >
              {title}
            </motion.h1>
            <motion.p
              {...rise(0.06)}
              className="mt-6 max-w-md text-pretty text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400"
            >
              {description}
            </motion.p>
            <motion.div
              {...rise(0.12)}
              className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6"
            >
              <a href={primaryHref} className={`${primary} cursor-pointer`}>
                {primaryLabel}
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a href={secondaryHref} className={`${secondary} cursor-pointer`}>
                {secondaryLabel}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>

          <motion.div
            ref={stage}
            {...rise(0.2)}
            role="group"
            aria-label="Galería interactiva de servicios y capacidades"
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            onFocus={(event) => setFocused((event.target as Element).matches(":focus-visible"))}
            onBlur={onBlur}
            className="relative h-[460px] w-full sm:h-[520px] lg:col-span-7 lg:h-[560px] xl:h-[620px]"
          >
            {box &&
              panels.map((panel, index) => {
                const current = index === active;
                const hiddenLength = open - (lengths[index] ?? closed);
                return (
                  <motion.button
                    key={`${panel.title}-${index}`}
                    ref={(node) => {
                      buttons.current[index] = node;
                    }}
                    type="button"
                    aria-expanded={current}
                    aria-label={panel.line ? `${panel.title}: ${panel.line}` : panel.title}
                    onPointerEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                    whileTap={{ scale: 0.985 }}
                    initial={false}
                    animate={{
                      x: vertical ? 0 : offsets[index],
                      y: vertical ? offsets[index] : 0,
                      clipPath: vertical
                        ? `inset(0px 0px ${hiddenLength}px 0px round ${radius}px)`
                        : `inset(0px ${hiddenLength}px 0px 0px round ${radius}px)`,
                    }}
                    transition={slide}
                    style={vertical ? { width: "100%", height: open } : { width: open, height: "100%" }}
                    className="absolute left-0 top-0 block cursor-pointer overflow-hidden rounded-[20px] bg-neutral-100 text-left will-change-transform focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white lg:rounded-[24px] dark:bg-neutral-800"
                  >
                    <motion.img
                      src={panel.image}
                      alt={panel.alt}
                      width={1200}
                      height={1400}
                      loading="eager"
                      decoding="async"
                      draggable={false}
                      initial={false}
                      animate={{
                        x: vertical ? 0 : -hiddenLength / 2,
                        y: vertical ? -hiddenLength / 2 : 0,
                      }}
                      transition={slide}
                      className={`absolute inset-0 h-full w-full object-cover dark:brightness-[0.9] ${panel.focus ?? "object-center"}`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 ${
                        vertical
                          ? "top-0 h-28 bg-gradient-to-b"
                          : "bottom-0 h-1/2 bg-gradient-to-t"
                      } from-neutral-950/65 to-transparent`}
                    />
                    <span
                      className={`absolute left-0 flex flex-col gap-1 ${
                        vertical ? "top-0 px-4 pt-4" : "bottom-0 px-5 pb-5"
                      }`}
                      style={{ width: vertical ? "100%" : open }}
                    >
                      <span className="hidden text-base font-medium tracking-tight text-white lg:block lg:text-lg">
                        {panel.title}
                      </span>
                      {panel.line && (
                        <motion.span
                          initial={false}
                          animate={{ opacity: current ? 1 : 0, y: current ? 0 : 6 }}
                          transition={{
                            duration: reduce || !current ? 0 : 0.45,
                            ease: EASE,
                            delay: current && !reduce ? 0.35 : 0,
                          }}
                          className="hidden h-11 max-w-sm text-sm leading-[22px] text-white/85 lg:block"
                        >
                          {panel.line}
                        </motion.span>
                      )}
                    </span>
                  </motion.button>
                );
              })}
          </motion.div>
        </div>
      </MotionConfig>
    </section>
  );
}
