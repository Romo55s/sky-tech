"use client"

import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export function PageMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    gsap.registerPlugin(ScrollTrigger)
    const compact = window.matchMedia("(max-width: 900px)").matches
    const rise = compact ? 13 : 30
    const contentRise = compact ? 11 : 24
    const cardRise = compact ? 10 : 28

    const context = gsap.context(() => {
      const reveals: Array<[string, gsap.TweenVars]> = [
        [".services .section-top, .services > h2", { y: rise }],
        [".service-main > img", { clipPath: compact ? "inset(4% 0 4% 0)" : "inset(10% 0 10% 0)", scale: compact ? 1.025 : 1.06 }],
        [".service-main > div > *", { y: contentRise }],
        [".service-list article", { y: contentRise }],
        [".technology-copy > *", { y: contentRise }],
        [".stories-heading > *", { y: contentRise }],
        [".proof-card", { y: cardRise }],
        [".company-heading > *, .company-body > *", { y: contentRise }],
        [".contact > div > *", { y: contentRise }],
        [".sky-footer .footer-top, .sky-footer .footer-columns > *, .sky-footer .footer-bottom", { y: compact ? 9 : 20 }],
        [".capability-mobile-card", { y: compact ? 12 : 0 }],
      ]

      if (!compact) {
        reveals.push([".contact form > *", { y: contentRise }])
      }

      for (const [selector, from] of reveals) {
        gsap.utils.toArray<HTMLElement>(selector).forEach((element) => {
          gsap.fromTo(
            element,
            { ...from, autoAlpha: 0, willChange: "transform, opacity" },
            {
              x: 0,
              y: 0,
              scale: 1,
              clipPath: "inset(0% 0 0% 0)",
              autoAlpha: 1,
              willChange: "auto",
              ease: "none",
              scrollTrigger: {
                trigger: element,
                start: compact ? "top 94%" : "top 88%",
                end: compact ? "top 78%" : "top 38%",
                scrub: compact ? 0.24 : 0.55,
                invalidateOnRefresh: true,
              },
            },
          )
        })
      }

      const technologyImage = document.querySelector<HTMLElement>(".technology-image")
      if (technologyImage) {
        gsap.fromTo(
          technologyImage,
          { scale: compact ? 1.04 : 1.12, yPercent: compact ? 0 : -2 },
          {
            scale: 1,
            yPercent: compact ? 0 : 2,
            ease: "none",
            scrollTrigger: {
              trigger: ".technology-feature",
              start: "top bottom",
              end: "bottom top",
              scrub: compact ? 0.3 : 0.7,
              invalidateOnRefresh: true,
            },
          },
        )
      }
    })

    return () => context.revert()
  }, [])

  return null
}
