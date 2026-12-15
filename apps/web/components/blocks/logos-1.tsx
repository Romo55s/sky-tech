"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";

const specialties = [
  {
    name: "Leonardo",
    model: "AW109",
    detail: "Echo · Grand · GrandNew",
    logo: "/brand/leonardo.svg",
    alt: "Leonardo",
    width: 254,
    height: 45,
  },
  {
    name: "Pratt & Whitney",
    model: "PW206C / PW207C",
    detail: "Mantenimiento de motores",
    logo: "/brand/pratt-whitney.svg",
    alt: "Pratt & Whitney",
    width: 260,
    height: 60,
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Logos1() {
  const id = useId();
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby={id} className="maintenance-brands">
      <div className="maintenance-brands-inner">
        <motion.h2
          id={id}
          className="maintenance-brands-title"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: reduce ? 0 : 0.6, ease: EASE }}
        >
          Marcas de nuestra <span>especialidad</span>
        </motion.h2>

        <div className="maintenance-brands-layout">
          <motion.figure
            className="maintenance-brands-photo"
            initial={reduce ? false : { opacity: 0, scale: 0.985 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: reduce ? 0 : 0.7, ease: EASE }}
          >
            <img
              src="/skytech/confidence-aw109-flight-alt.webp"
              alt="Helicóptero de la familia AW109 estacionado en plataforma"
              width={1920}
              height={1080}
              loading="lazy"
              decoding="async"
            />
          </motion.figure>

          <ul
            aria-label="Fabricantes y modelos atendidos"
            className="maintenance-brands-list"
          >
            {specialties.map((item, index) => (
              <motion.li
                key={item.name}
                className="maintenance-brand"
                initial={reduce ? false : { opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: reduce ? 0 : 0.55,
                  ease: EASE,
                  delay: reduce ? 0 : index * 0.08,
                }}
              >
                <div className="maintenance-brand-logo">
                  <img
                    src={item.logo}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="maintenance-brand-model">
                  <h3>{item.model}</h3>
                  <p>{item.detail}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
