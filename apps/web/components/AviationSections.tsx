"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import ArrowUpRightIcon from "@/components/ArrowUpRightIcon"

const capabilities = [
  {
    category: "Aeronaves",
    title: "Mantenimiento de helicópteros AW109.",
    copy: "Servicio clase 2 para las variantes Echo, Grand y GrandNew.",
    action: "Ver servicios",
    image: "/skytech/capability-aircraft.webp",
    alt: "Helicóptero AW109 en plataforma",
  },
  {
    category: "Motores",
    title: "Motores Pratt & Whitney.",
    copy: "Mantenimiento clase 3 para motores PW206C y PW207C.",
    action: "Ver servicios",
    image: "/skytech/service-engine.webp",
    alt: "Técnico trabajando en un motor aeronáutico",
  },
  {
    category: "Helipuertos",
    title: "Mantenimiento de helipuertos.",
    copy: "Inspección y mantenimiento de instalaciones de helipuerto.",
    action: "Ver servicios",
    image: "/skytech/capability-helipad.webp",
    alt: "Helipuerto con aeronaves en plataforma",
  },
  {
    category: "Gestoría",
    title: "Gestoría aeronáutica.",
    copy: "Trámites para aeronaves y asesoría para compra y venta.",
    action: "Ver servicios",
    image: "/skytech/capability-gestoria.webp",
    alt: "Instalaciones de una base aeronáutica vistas desde el exterior",
  },
]

const proofPoints = [
  {
    title: "Ala rotativa · clase 2",
    copy: "Mantenimiento de helicópteros con permisos y certificaciones correspondientes.",
    image: "/skytech/capability-aircraft.webp",
    alt: "Helicóptero en proceso de mantenimiento dentro de un hangar",
  },
  {
    title: "Motores · clase 3",
    copy: "Servicio para motores Pratt & Whitney PW206C y PW207C.",
    image: "/skytech/service-engine.webp",
    alt: "Motor de helicóptero en mantenimiento",
  },
  {
    title: "Infraestructura de helipuerto",
    copy: "Inspección física y documental, manuales de operación y protocolos SEI.",
    image: "/skytech/capability-helipad.webp",
    alt: "Helipuerto preparado para operaciones aéreas",
  },
]

export function TechnologyFeature() {
  return (
    <section
      id="servicios"
      className="technology-feature"
      aria-labelledby="technology-title"
    >
      <img
        className="technology-image"
        src="/skytech/feature-fleet-mro.webp"
        alt="Helicópteros dentro de un hangar de mantenimiento aeronáutico"
      />
      <div className="technology-shade" />
      <div className="technology-copy">
        <h2 id="technology-title">
          Todo se conecta para que cada vuelo sea posible.
        </h2>
        <a href="#capacidades" className="technology-link landing-action">
          Ver capacidades técnicas <span aria-hidden="true">↘</span>
        </a>
      </div>
    </section>
  )
}

export function ServiceStories() {
  return (
    <section className="service-stories" aria-labelledby="stories-title">
      <div className="stories-heading">
        <h2 id="stories-title">Alcances técnicos para cada frente.</h2>
        <a className="stories-link landing-action" href="#contacto">
              Explorar servicios <ArrowUpRightIcon className="ml-1 inline-block h-4 w-4 shrink-0 align-middle" />
        </a>
      </div>
      <div className="proof-grid">
        {proofPoints.map((point) => (
          <article className="proof-card" key={point.title}>
            <img
              className="proof-card-image"
              src={point.image}
              alt={point.alt}
              loading="lazy"
            />
            <h3>{point.title}</h3>
            <p>{point.copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function PartnerJourney() {
  const section = useRef<HTMLElement>(null)
  const [desktopMotion, setDesktopMotion] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(min-width: 901px)")
    const update = () => setDesktopMotion(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    const root = section.current
    if (
      !root ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !desktopMotion
    )
      return
    gsap.registerPlugin(ScrollTrigger)
    const images = Array.from(
      root.querySelectorAll<HTMLElement>(".capability-image")
    )
    const copies = Array.from(
      root.querySelectorAll<HTMLElement>(".capability-copy")
    )
    const categories = Array.from(
      root.querySelectorAll<HTMLElement>(".capability-category")
    )
    const progressLine = root.querySelector<HTMLElement>(".capability-progress")
    const firstImage = images[0]
    const firstCopy = copies[0]
    if (
      images.length !== capabilities.length ||
      copies.length !== capabilities.length ||
      !firstImage ||
      !firstCopy
    )
      return

    const markActive = (index: number) => {
      categories.forEach((category, categoryIndex) => {
        category.classList.toggle("is-active", categoryIndex === index)
        category.setAttribute(
          "aria-current",
          categoryIndex === index ? "step" : "false"
        )
      })
    }

    gsap.set(images, { autoAlpha: 0, scale: 1.04, y: 18 })
    gsap.set(copies, { autoAlpha: 0, y: 18 })
    gsap.set(firstImage, { autoAlpha: 1, scale: 1, y: 0 })
    gsap.set(firstCopy, { autoAlpha: 1, y: 0 })
    gsap.set(progressLine, { scaleX: 0, transformOrigin: "left center" })
    markActive(0)

    const timeline = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (trigger) =>
          markActive(
            Math.min(
              capabilities.length - 1,
              Math.round(trigger.progress * (capabilities.length - 1))
            )
          ),
      },
    })
    const lastStep = capabilities.length - 1
    timeline.to(progressLine, { scaleX: 1, duration: lastStep }, 0)
    for (let index = 0; index < lastStep; index++) {
      const currentImage = images[index]
      const nextImage = images[index + 1]
      const currentCopy = copies[index]
      const nextCopy = copies[index + 1]
      if (!currentImage || !nextImage || !currentCopy || !nextCopy) continue
      const switchAt = index + 0.72
      timeline.to(
        currentImage,
        { autoAlpha: 0, scale: 1.035, y: -12, duration: 0.28 },
        switchAt
      )
      timeline.fromTo(
        nextImage,
        { autoAlpha: 0, scale: 1.045, y: 18 },
        { autoAlpha: 1, scale: 1, y: 0, duration: 0.28 },
        switchAt
      )
      timeline.to(
        currentCopy,
        { autoAlpha: 0, y: -12, duration: 0.2 },
        switchAt + 0.02
      )
      timeline.fromTo(
        nextCopy,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.2 },
        switchAt + 0.05
      )
    }
    return () => {
      timeline.scrollTrigger?.kill()
      timeline.kill()
      gsap.set(
        [...images, ...copies, ...(progressLine ? [progressLine] : [])],
        { clearProps: "all" }
      )
      categories.forEach((category) => {
        category.classList.remove("is-active")
        category.removeAttribute("aria-current")
      })
    }
  }, [desktopMotion])

  return (
    <section
      ref={section}
      id="capacidades"
      className="partner-journey"
      aria-labelledby="capabilities-title"
    >
      <div className="partner-track">
        <div className="partner-stage">
          <div className="capability-intro">
            <h2 id="capabilities-title">
              AW109, motores Pratt &amp; Whitney y helipuertos.
            </h2>
          </div>
          <div className="capability-list" aria-label="Capacidades de Sky Tech">
            {capabilities.map((item, index) => (
              <p
                className="capability-category"
                key={item.category}
                aria-current={index === 0 ? "step" : "false"}
              >
                <span>{item.category}</span>
              </p>
            ))}
          </div>
          <div className="capability-gallery" aria-hidden="true">
            {capabilities.map((item, index) => (
              <img
                className="capability-image"
                src={item.image}
                alt=""
                key={item.category}
                style={{ zIndex: capabilities.length - index }}
                loading={index === 0 ? "eager" : "lazy"}
              />
            ))}
          </div>
          <div className="capability-copy-stack" aria-live="polite">
            {capabilities.map((item) => (
              <article className="capability-copy" key={item.category}>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <a className="landing-action" href="#contacto">{item.action} <ArrowUpRightIcon className="ml-1 inline-block h-4 w-4 shrink-0 align-middle" /></a>
              </article>
            ))}
            <div className="capability-progress-track" aria-hidden="true">
              <span className="capability-progress" />
            </div>
          </div>
          <div className="capability-mobile-list">
            {capabilities.map((item) => (
              <article className="capability-mobile-card" key={item.category}>
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                />
                <div className="capability-mobile-copy">
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <a className="landing-action" href="#contacto">{item.action} <ArrowUpRightIcon className="ml-1 inline-block h-4 w-4 shrink-0 align-middle" /></a>
                </div>
              </article>
            ))}
          </div>
          <div
            className="capability-mobile-gallery"
            data-lenis-prevent-horizontal
            role="region"
            aria-roledescription="carousel"
            aria-label="Capacidades de Sky Tech. Desliza para explorar las imágenes."
            tabIndex={0}
          >
            {capabilities.map((item, index) => (
              <article
                className="capability-gallery-slide"
                key={item.category}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} de ${capabilities.length}`}
              >
                <img src={item.image} alt={item.alt} loading="lazy" />
                <div className="capability-gallery-caption">
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
