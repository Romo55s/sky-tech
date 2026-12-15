"use client"
// Adapted from licensed React Bits Pro Navigation 17.
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import Image from "next/image"
import { motion, useReducedMotion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { WhatsAppLink } from "../WhatsAppLink"
import StaggeredMenu from "./StaggeredMenu"
const sections = [
  { label: "Inicio", href: "/" },
  { label: "Mantenimiento", href: "/mantenimiento" },
  { label: "Gestoría", href: "/gestoria-y-asesoria" },
  { label: "Aeronaves", href: "/aeronaves" },
  { label: "Nosotros", href: "/acerca-de-nosotros" },
  { label: "Contacto", href: "/contacto" },
]
export default function Navigation17() {
  const pathname = usePathname()
  const reduce = useReducedMotion()
  const [condensed, setCondensed] = useState(false)
  const [active, setActive] = useState(pathname)
  const [storyNavHidden, setStoryNavHidden] = useState(false)
  const solidNav = pathname !== "/" || condensed
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const journey = pathname === "/" ? document.getElementById("experiencia") : null
      setCondensed(
        journey ? journey.getBoundingClientRect().bottom <= 0 : false
      )
      const confidenceTitle = pathname === "/" ? document.getElementById("experience-title") : null
      const specialtyTitle = document.querySelector(
        ".experience-finale-heading"
      )
      const threshold = innerHeight * 0.32
      setStoryNavHidden(pathname === "/" && (
        Boolean(
          confidenceTitle &&
          specialtyTitle &&
          confidenceTitle.getBoundingClientRect().top <= threshold &&
          specialtyTitle.getBoundingClientRect().top > threshold
        )
      ))
      setActive(pathname)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [pathname])

  return (
    <motion.header
      className={`sky-navigation ${solidNav ? "is-condensed" : ""}`}
      initial={false}
      animate={
        storyNavHidden
          ? {
              opacity: 0,
              y: -18,
              transitionEnd: { visibility: "hidden" },
            }
          : { opacity: 1, y: 0, visibility: "visible" }
      }
      transition={{ duration: reduce ? 0 : 0.32, ease: [0.22, 0.68, 0, 1] }}
      aria-hidden={storyNavHidden}
      inert={storyNavHidden}
    >
      <motion.nav
        layout={!reduce}
        transition={{ duration: reduce ? 0 : 0.35 }}
        aria-label="Navegación principal"
        className="sky-nav-bar sky-nav-desktop"
      >
        <a
          href="/"
          className="brand"
          aria-label="Sky Tech Helicopters — Inicio"
        >
          <Image
            className="nav-brand-logo"
            src={pathname === "/" && !condensed
              ? "/brand/skytech-horizontal-dark.svg"
              : "/brand/skytech-horizontal-light.svg"}
            alt=""
            width={180}
            height={44}
            priority
          />
        </a>
        <ul
          className="desktop-links"
          style={{ gap: "clamp(8px, 1.2vw, 18px)" }}
        >
          {sections.map((s) => (
            <li key={s.href}>
              <a href={s.href} aria-current={active === s.href ? "page" : undefined}>
                {active === s.href && (
                  <motion.span
                    className="nav-dot"
                    layoutId="sky-nav-indicator"
                    transition={{ duration: reduce ? 0 : 0.25 }}
                  />
                )}
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <a href="/contacto" className="nav-cta landing-action">
            Contacto <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <WhatsAppLink className="nav-whatsapp" />
        </div>
      </motion.nav>
      <div className="sky-nav-mobile">
        <StaggeredMenu
          items={sections.map((section) => ({
            label: section.label,
            ariaLabel: `Ir a ${section.label.toLowerCase()}`,
            link: section.href,
          }))}
          activeSection={active}
          condensed={solidNav}
          colors={["#163B60", "#0D131A"]}
          accentColor="#1651E0"
          menuButtonColor="#FFFFFF"
          openMenuButtonColor="#D7E1EB"
          contactHref="/contacto"
        />
      </div>
    </motion.header>
  )
}
