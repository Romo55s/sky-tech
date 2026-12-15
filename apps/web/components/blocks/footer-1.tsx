"use client"
// Adapted from licensed React Bits Pro Footer 1.
import { motion, useReducedMotion } from "motion/react"
import { ArrowUpRight, ArrowUp } from "lucide-react"
import ArrowUpRightIcon from "@/components/ArrowUpRightIcon"
import Image from "next/image"
import { EmailLink } from "../EmailLink"
import { WhatsAppLink } from "../WhatsAppLink"
export default function Footer1() {
  const reduce = useReducedMotion()
  return (
    <footer className="sky-footer">
      <div className="footer-top">
        <a className="landing-action" href="/">
          Volver al inicio <ArrowUp size={16} aria-hidden="true" />
        </a>
      </div>
      <div className="footer-columns">
        <div>
          <h3>AW109 · motores P&amp;W · helipuertos.</h3>
          <p>
            Mantenimiento clase 2 y 3, gestoría
            <br />de aeronaves y helipuertos.
          </p>
        </div>
        <div>
          <h4>Explora</h4>
          <a href="/mantenimiento">Mantenimiento</a>
          <a href="/gestoria-y-asesoria">Gestoría y asesoría</a>
          <a href="/aeronaves">Aeronaves</a>
          <a href="/acerca-de-nosotros">Nosotros</a>
          <a className="landing-action" href="/contacto">
            Contactar a Sky Tech <ArrowUpRight size={14} />
          </a>
        </div>
        <div>
          <h4>Contacto directo</h4>
          <WhatsAppLink className="footer-whatsapp" />
          <EmailLink
            className="footer-email"
            label="contacto@skytechhelicopters.com"
          />
        </div>
        <div>
          <h4>Base de operaciones</h4>
          <p>
            Helipuerto Helicopters Valley
            <br />
            Bosque Real, Huixquilucan
            <br />
            Estado de México
          </p>
        </div>
      </div>
      <motion.div
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.7 }}
        className="footer-wordmark"
        role="img"
        aria-label="Sky Tech"
      >
        <Image
          className="footer-brand-logo"
          src="/brand/skytech-wordmark-only-white.svg"
          alt=""
          width={1280}
          height={193}
        />
      </motion.div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Sky Tech Helicopters</span>
        <a className="landing-action" href="/contacto">Contactar a Sky Tech <ArrowUpRightIcon className="ml-1 inline-block h-4 w-4 shrink-0 align-middle" /></a>
      </div>
    </footer>
  )
}
