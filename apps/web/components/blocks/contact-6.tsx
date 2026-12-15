"use client";

import { motion, useReducedMotion } from "motion/react";
import { MessageCircleQuestion } from "lucide-react";
import type { ReactNode } from "react";

export default function Contact6({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <div className="contact-form-card">
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="contact-form-panel"
      >
        <div className="contact-form-icon">
          <MessageCircleQuestion
            aria-hidden="true"
            strokeWidth={1.75}
          />
        </div>

        <h3>Solicita una llamada</h3>

        <p className="contact-form-description">
          Indica el modelo de aeronave y el servicio que necesitas. Sky Tech
          revisará tu solicitud y se pondrá en contacto contigo.
        </p>

        {children}
      </motion.div>
    </div>
  );
}
