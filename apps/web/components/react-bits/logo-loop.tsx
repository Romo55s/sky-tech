"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import styles from "./logo-loop.module.css";

type LogoLoopItem = {
  name: string;
  logo: string;
  width: number;
};

export default function LogoLoop({
  items,
  label,
}: {
  items: LogoLoopItem[];
  label: string;
}) {
  const reduceMotion = useReducedMotion();
  const copies = reduceMotion ? 1 : 2;

  return (
    <div className={styles.viewport} role="region" aria-label={label}>
      <motion.div
        className={styles.track}
        animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 26, ease: "linear", repeat: Infinity }
        }
      >
        {Array.from({ length: copies }, (_, copy) => (
          <ul
            className={styles.group}
            key={`logo-group-${copy}`}
            aria-hidden={copy > 0 || undefined}
          >
            {items.map((item) => (
              <li className={styles.item} key={item.name}>
                <Image
                  src={item.logo}
                  alt={copy === 0 ? item.name : ""}
                  width={item.width}
                  height={72}
                  sizes={`${item.width}px`}
                  loading="eager"
                />
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}
