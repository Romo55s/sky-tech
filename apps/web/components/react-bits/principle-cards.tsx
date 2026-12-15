"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import styles from "./principle-cards.module.css";

type Principle = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export default function PrincipleCards({
  title,
  items,
}: {
  title: string;
  items: Principle[];
}) {
  const reduceMotion = useReducedMotion();

  return (
    <section className={styles.section} aria-label={title}>
      <h3 className={styles.heading}>{title}</h3>
      <div className={styles.grid}>
        {items.map((item) => (
          <motion.div
            key={item.title}
            className={styles.cardWrap}
            whileHover={reduceMotion ? undefined : { y: -6 }}
            transition={{ type: "spring", stiffness: 240, damping: 24 }}
          >
            <article
              className={styles.card}
              onPointerMove={(event) => {
                if (reduceMotion || event.pointerType !== "mouse") return;
                const rect = event.currentTarget.getBoundingClientRect();
                const x = ((event.clientX - rect.left) / rect.width) * 100;
                const y = ((event.clientY - rect.top) / rect.height) * 100;
                event.currentTarget.style.setProperty("--pointer-x", `${x}%`);
                event.currentTarget.style.setProperty("--pointer-y", `${y}%`);
                event.currentTarget.style.setProperty("--tilt-x", `${(50 - y) * 0.06}deg`);
                event.currentTarget.style.setProperty("--tilt-y", `${(x - 50) * 0.06}deg`);
              }}
              onPointerLeave={(event) => {
                event.currentTarget.style.setProperty("--pointer-x", "50%");
                event.currentTarget.style.setProperty("--pointer-y", "50%");
                event.currentTarget.style.setProperty("--tilt-x", "0deg");
                event.currentTarget.style.setProperty("--tilt-y", "0deg");
              }}
            >
              <div className={styles.image}>
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 88vw, (max-width: 900px) 45vw, 30vw"
                />
              </div>
              <div className={styles.copy}>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </article>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
