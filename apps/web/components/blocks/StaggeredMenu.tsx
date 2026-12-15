"use client"

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react"
import type { CSSProperties } from "react"
import Image from "next/image"
import { gsap } from "gsap"
import ArrowUpRightIcon from "@/components/ArrowUpRightIcon"
import { WhatsAppLink } from "../WhatsAppLink"
import "./StaggeredMenu.css"

export type StaggeredMenuItem = {
  label: string
  ariaLabel: string
  link: string
}

type StaggeredMenuProps = {
  items: StaggeredMenuItem[]
  activeSection?: string
  condensed?: boolean
  colors?: string[]
  accentColor?: string
  menuButtonColor?: string
  openMenuButtonColor?: string
  contactHref?: string
  onMenuOpen?: () => void
  onMenuClose?: () => void
}

/** React Bits Pro Staggered Menu, styled for Sky Tech's mobile navigation. */
export default function StaggeredMenu({
  items,
  activeSection,
  condensed = false,
  colors = ["#163B60", "#0D131A"],
  accentColor = "#1651E0",
  menuButtonColor = "#FFFFFF",
  openMenuButtonColor = "#D7E1EB",
  contactHref = "/contacto",
  onMenuOpen,
  onMenuClose,
}: StaggeredMenuProps) {
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const hamburgerTopRef = useRef<HTMLSpanElement>(null)
  const hamburgerMiddleRef = useRef<HTMLSpanElement>(null)
  const hamburgerBottomRef = useRef<HTMLSpanElement>(null)
  const layerRefs = useRef<(HTMLDivElement | null)[]>([])
  const timelineRef = useRef<gsap.core.Animation | null>(null)
  const openRef = useRef(false)

  useLayoutEffect(() => {
    const panel = panelRef.current
    const layers = layerRefs.current.filter(
      (layer): layer is HTMLDivElement => layer !== null
    )
    if (!panel) return
    const context = gsap.context(() => {
      gsap.set([panel, ...layers], { xPercent: 100 })
      gsap.set(panel, { autoAlpha: 0 })
      gsap.set(hamburgerTopRef.current, { y: -6, rotate: 0 })
      gsap.set(hamburgerMiddleRef.current, { y: 0, autoAlpha: 1, x: 0 })
      gsap.set(hamburgerBottomRef.current, { y: 6, rotate: 0 })
    }, wrapperRef)
    return () => {
      timelineRef.current?.kill()
      context.revert()
    }
  }, [])

  const animateOpen = useCallback(() => {
    const panel = panelRef.current
    const layers = layerRefs.current.filter(
      (layer): layer is HTMLDivElement => layer !== null
    )
    if (!panel) return
    timelineRef.current?.kill()
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    const duration = reduced ? 0 : 0.68
    const links = panel.querySelectorAll<HTMLElement>(".sm-panel-itemLabel")
    const timeline = gsap.timeline()
    layers.forEach((layer, index) => {
      timeline.to(
        layer,
        { xPercent: 0, duration: reduced ? 0 : 0.52, ease: "power4.out" },
        index * 0.075
      )
    })
    timeline
      .set(panel, { autoAlpha: 1 }, 0)
      .to(
        panel,
        { xPercent: 0, duration, ease: "power4.out" },
        layers.length * 0.075
      )
      .fromTo(
        links,
        { yPercent: 135, rotate: 8 },
        {
          yPercent: 0,
          rotate: 0,
          duration: reduced ? 0 : 0.78,
          ease: "power4.out",
          stagger: reduced ? 0 : 0.085,
        },
        layers.length * 0.075 + (reduced ? 0 : 0.13)
      )
    timelineRef.current = timeline
  }, [])

  const animateClose = useCallback(() => {
    const panel = panelRef.current
    const layers = layerRefs.current.filter(
      (layer): layer is HTMLDivElement => layer !== null
    )
    if (!panel) return
    timelineRef.current?.kill()
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    timelineRef.current = gsap.to([panel, ...layers], {
      xPercent: 100,
      duration: reduced ? 0 : 0.34,
      ease: "power3.in",
      overwrite: "auto",
      onComplete: () => {
        gsap.set(panel, { autoAlpha: 0 })
      },
    })
  }, [])

  const animateHamburger = useCallback((isOpen: boolean) => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    const duration = reduced ? 0 : 0.32
    const ease = isOpen ? "power3.out" : "power2.inOut"

    gsap.to(hamburgerTopRef.current, {
      y: isOpen ? 0 : -6,
      rotate: isOpen ? 45 : 0,
      duration,
      ease,
      overwrite: "auto",
    })
    gsap.to(hamburgerMiddleRef.current, {
      x: isOpen ? 8 : 0,
      autoAlpha: isOpen ? 0 : 1,
      duration,
      ease,
      overwrite: "auto",
    })
    gsap.to(hamburgerBottomRef.current, {
      y: isOpen ? 0 : 6,
      rotate: isOpen ? -45 : 0,
      duration,
      ease,
      overwrite: "auto",
    })
  }, [])

  const closeMenu = useCallback(
    (restoreFocus = false) => {
      if (!openRef.current) return
      openRef.current = false
      setOpen(false)
      onMenuClose?.()
      animateClose()
      animateHamburger(false)
      if (restoreFocus) requestAnimationFrame(() => buttonRef.current?.focus())
    },
    [animateClose, animateHamburger, onMenuClose]
  )

  const toggleMenu = () => {
    if (openRef.current) {
      closeMenu()
      return
    }
    openRef.current = true
    setOpen(true)
    onMenuOpen?.()
    animateOpen()
    animateHamburger(true)
  }

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu(true)
    }
    const onResize = () => {
      if (window.innerWidth > 1000) closeMenu(true)
    }
    const onPointerDown = (event: PointerEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      )
        closeMenu()
    }
    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("resize", onResize)
    document.addEventListener("pointerdown", onPointerDown)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("resize", onResize)
      document.removeEventListener("pointerdown", onPointerDown)
    }
  }, [open, closeMenu])

  const underlays = colors.slice(0, 3)

  return (
    <div
      ref={wrapperRef}
      className="staggered-menu-wrapper fixed-wrapper sky-staggered-menu"
      data-open={open || undefined}
      data-condensed={condensed || undefined}
      style={{ "--sm-accent": accentColor } as CSSProperties}
    >
      <div className="sm-prelayers" aria-hidden="true">
        {underlays.map((color, index) => (
          <div
            className="sm-prelayer"
            key={`${color}-${index}`}
            ref={(element) => {
              layerRefs.current[index] = element
            }}
            style={{ background: color }}
          />
        ))}
      </div>
      <div className="staggered-menu-header">
        <a
          className="sm-logo sky-sm-logo"
          href="/"
          aria-label="Sky Tech Helicopters — Inicio"
        >
          <Image
            className="sky-sm-logo-img"
            src={open || !condensed
              ? "/brand/skytech-horizontal-dark.svg"
              : "/brand/skytech-horizontal-light.svg"}
            alt=""
            width={180}
            height={44}
          />
        </a>
        <div className="sm-header-actions">
          <button
            ref={buttonRef}
            type="button"
            className="sm-toggle"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="sky-staggered-panel"
            onClick={toggleMenu}
            style={{ color: open ? openMenuButtonColor : menuButtonColor }}
          >
            <span className="sm-icon sm-hamburger" aria-hidden="true">
              <span
                ref={hamburgerTopRef}
                className="sm-icon-line sm-icon-line-top"
              />
              <span
                ref={hamburgerMiddleRef}
                className="sm-icon-line sm-icon-line-middle"
              />
              <span
                ref={hamburgerBottomRef}
                className="sm-icon-line sm-icon-line-bottom"
              />
            </span>
          </button>
        </div>
      </div>
      <aside
        id="sky-staggered-panel"
        ref={panelRef}
        className="staggered-menu-panel"
        aria-label="Navegación móvil"
        aria-hidden={!open}
        inert={!open}
        data-lenis-prevent
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu()
        }}
      >
        <div className="sm-panel-inner">
          <ul className="sm-panel-list" role="list" data-numbering="true">
            {items.map((item, index) => (
              <li className="sm-panel-itemWrap" key={item.label}>
                <a
                  className="sm-panel-item"
                  href={item.link}
                  aria-label={item.ariaLabel}
                  aria-current={
                    activeSection === item.link
                      ? "page"
                      : undefined
                  }
                  data-index={index + 1}
                  onClick={() => closeMenu(true)}
                >
                  <span className="sm-panel-itemLabel">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="sm-panel-bottom">
            <WhatsAppLink
              className="sm-panel-whatsapp"
              onClick={() => closeMenu(true)}
            />
            <a
              href={contactHref}
              className="sm-panel-contact landing-action"
              onClick={() => closeMenu()}
            >
              Contactar a Sky Tech <ArrowUpRightIcon className="ml-1 inline-block h-4 w-4 shrink-0 align-middle" />
            </a>
          </div>
        </div>
      </aside>
    </div>
  )
}
