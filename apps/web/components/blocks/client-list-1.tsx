"use client";

import { useId, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

const clients = [
  {
    name: "Fiscalía General del Estado de San Luis Potosí",
    image: "/brand/clients/fiscalia-san-luis.webp",
    alt: "Fiscalía General del Estado de San Luis Potosí",
    width: 1278,
    height: 449,
  },
  {
    name: "Comisión Nacional del Agua",
    image: "/brand/clients/conagua.webp",
    alt: "Comisión Nacional del Agua, CONAGUA",
    width: 1440,
    height: 533,
  },
  {
    name: "Servicios Aéreos Milenio",
    image: "/brand/clients/servicios-aereos-milenio.webp",
    alt: "Servicios Aéreos Milenio",
    width: 1314,
    height: 706,
  },
  {
    name: "Aerowin",
    image: "/brand/clients/aerowin.webp",
    alt: "Aerowin",
    width: 1431,
    height: 604,
  },
  {
    name: "Vjet",
    image: "/brand/clients/vjet.webp",
    alt: "Vjet",
    width: 1440,
    height: 408,
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Client = (typeof clients)[number];

function LogoCard({ client, duplicate = false }: { client: Client; duplicate?: boolean }) {
  return (
    <li
      aria-hidden={duplicate || undefined}
      className="grid h-32 w-[210px] shrink-0 place-items-center overflow-hidden rounded-2xl border border-[#dbe3eb] bg-white p-5 shadow-[0_8px_28px_rgba(13,19,26,0.035)] sm:h-36 sm:w-[240px] sm:p-6"
    >
      <img
        src={client.image}
        alt={duplicate ? "" : client.alt}
        width={client.width}
        height={client.height}
        loading="lazy"
        decoding="async"
        className={`max-h-20 w-full object-contain ${client.name === "Servicios Aéreos Milenio" ? "max-w-[190px]" : "max-w-[270px]"}`}
      />
    </li>
  );
}

// Opposing, seamless logo tracks follow the React Bits Pro Social Proof 9 pattern.
function LogoMarquee({
  items,
  direction,
  paused,
  decorative = false,
}: {
  items: Client[];
  direction: "left" | "right";
  paused: boolean;
  decorative?: boolean;
}) {
  const progress = useMotionValue(direction === "left" ? 0 : 50);
  const x = useTransform(progress, (value) => `${-value}%`);

  useAnimationFrame((_, delta) => {
    if (paused) return;

    const speed = 50 / (direction === "left" ? 42 : 50);
    const step = speed * (Math.min(delta, 64) / 1000);
    let next = progress.get() + (direction === "left" ? step : -step);

    if (next >= 50) next -= 50;
    if (next < 0) next += 50;
    progress.set(next);
  });

  return (
    <div
      aria-hidden={decorative || undefined}
      className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]"
    >
      <motion.ul
        aria-label="Logotipos de clientes de Sky Tech"
        className="flex w-max gap-3 py-1 sm:gap-4"
        style={{ x }}
      >
        {items.map((client) => (
          <LogoCard key={`${direction}-${client.name}`} client={client} />
        ))}
        {items.map((client) => (
          <LogoCard key={`${direction}-${client.name}-duplicate`} client={client} duplicate />
        ))}
      </motion.ul>
    </div>
  );
}

function StaticLogoGrid() {
  return (
    <ul
      aria-label="Clientes de Sky Tech"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5"
    >
      {clients.map((client) => (
        <li
          key={client.name}
          className="grid min-h-32 place-items-center overflow-hidden rounded-2xl border border-[#dbe3eb] bg-white p-5 shadow-[0_8px_28px_rgba(13,19,26,0.035)] sm:min-h-36 sm:p-6"
        >
          <img
            src={client.image}
            alt={client.alt}
            width={client.width}
            height={client.height}
            loading="lazy"
            decoding="async"
            className={`max-h-20 w-full object-contain ${client.name === "Servicios Aéreos Milenio" ? "max-w-[190px]" : "max-w-[270px]"}`}
          />
        </li>
      ))}
    </ul>
  );
}

export default function ClientList1() {
  const id = useId();
  const reduce = useReducedMotion();
  const [hovering, setHovering] = useState(false);
  const staticMode = Boolean(reduce);
  const tracksPaused = staticMode || hovering;

  return (
    <section
      aria-labelledby={id}
      className="w-full bg-[#f2f5f8] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-10 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-3xl">
            <h2
              id={id}
              className="text-balance text-3xl font-medium leading-[1.08] tracking-tight text-[#0d131a] sm:text-4xl lg:text-5xl"
            >
              Nuestros clientes
            </h2>
            <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-[#526477] sm:text-lg">
              Mantenimiento aeronáutico de helicópteros en México.
            </p>
          </div>

        </motion.div>

        {staticMode ? (
          <StaticLogoGrid />
        ) : (
          <div
            role="region"
            aria-label="Carrusel automático de logotipos de clientes"
            className="flex flex-col gap-3 sm:gap-4"
            onPointerEnter={() => setHovering(true)}
            onPointerLeave={() => setHovering(false)}
            onFocusCapture={() => setHovering(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setHovering(false);
              }
            }}
          >
            <LogoMarquee items={clients} direction="left" paused={tracksPaused} />
            <LogoMarquee
              items={[...clients].reverse()}
              direction="right"
              paused={tracksPaused}
              decorative
            />
          </div>
        )}
      </div>
    </section>
  );
}
