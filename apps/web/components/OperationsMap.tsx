"use client"
import { useEffect, useRef } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import ArrowUpRightIcon from "@/components/ArrowUpRightIcon"

export function OperationsMap() {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = section.current
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    gsap.registerPlugin(ScrollTrigger)
    const compact = window.matchMedia("(max-width: 700px)").matches
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 84%",
          end: "top 24%",
          scrub: compact ? 0.28 : 0.7,
          invalidateOnRefresh: true,
        },
      })

      timeline.fromTo(
        ".map-visual",
        {
          clipPath: compact ? "inset(0 3% 0 3% round 14px)" : "inset(0 8% 0 8% round 14px)",
          x: compact ? -8 : -24,
          autoAlpha: compact ? 0.86 : 0.72,
        },
        { clipPath: "inset(0 0% 0 0% round 14px)", x: 0, autoAlpha: 1, ease: "power2.out" },
        0,
      )
      timeline.fromTo(
        ".map-journey-photo",
        { clipPath: "inset(0 0 14% 0 round 12px)", y: compact ? 8 : 20, autoAlpha: 0.75 },
        { clipPath: "inset(0 0 0% 0 round 12px)", y: 0, autoAlpha: 1, ease: "power2.out" },
        0.12,
      )
      timeline.fromTo(
        ".map-journey-copy > *",
        { y: compact ? 10 : 18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, stagger: compact ? 0.05 : 0.08, ease: "power2.out" },
        0.25,
      )
      timeline.fromTo(
        ".map-bottom h2",
        { y: compact ? 10 : 18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, ease: "power2.out" },
        0.38,
      )
    }, root)

    return () => context.revert()
  }, [])

  return (
    <section ref={section} id="app" className="operations-map" aria-labelledby="operations-title">
      <figure className="map-visual">
        <Image
          src="/maps/edomex-region.svg?v=4"
          alt="Mapa del centro de México con el Estado de México resaltado y la zona aproximada de Bosque Real."
          width={1000}
          height={760}
          priority
        />
      </figure>
      <aside className="map-journey">
        <div className="map-journey-photo">
          <Image
            src="/skytech/operations-helipad.webp"
            alt="Helicópteros sobre la plataforma del helipuerto Helicopters Valley"
            width={740}
            height={960}
          />
        </div>
        <div className="map-journey-embed">
          <iframe
            title="Mapa de Google de Helicopters Valley en Bosque Real"
            src="https://maps.google.com/maps?q=Helipuerto%20Helicopters%20Valley%20Bosque%20Real%20Huixquilucan&z=16&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="map-journey-copy">
          <p>Base en Helicopters Valley, Bosque Real. También atendemos en la base de la aeronave.</p>
          <a
            href="https://maps.google.com/?q=Helipuerto+Helicopters+Valley+Bosque+Real+Huixquilucan"
            target="_blank"
            rel="noreferrer"
            className="text-link landing-action"
          >
            Abrir ubicación en Google Maps <ArrowUpRightIcon className="ml-1 inline-block h-4 w-4 shrink-0 align-middle" />
          </a>
        </div>
      </aside>
      <div className="map-bottom">
        <h2 id="operations-title">Base de operaciones en Huixquilucan.</h2>
      </div>
    </section>
  )
}
