"use client"

import { useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import gsap from "gsap"
import ArrowUpRightIcon from "@/components/ArrowUpRightIcon"

const loadCloudAtlas = () => import("@/components/react-bits/cloud-atlas")
const CloudAtlas = dynamic(() => import("@/components/react-bits/cloud-atlas"), {
  ssr: false,
})
const loadTextMorph = () => import("@/components/react-bits/text-morph")
const TextMorph = dynamic(() => import("@/components/react-bits/text-morph"), {
  ssr: false,
  loading: () => <span className="experience-finale-title">La confianza que eleva.</span>,
})

const finalePhrases = [
  "Una especialidad.",
  "Todo el compromiso.",
  "Confianza que eleva.",
  "Un solo propósito.",
  "Pasión por volar.",
]

const slides = [
  {
    image: "/skytech/confidence-aw109-flight.webp",
    alt: "Helicóptero AW109 en vuelo sobre un paisaje montañoso",
    title: "La ciudad cambia desde arriba.",
    copy: "Conectamos destinos con una perspectiva distinta y una operación pensada alrededor de cada pasajero.",
    link: "Conoce nuestros servicios",
    href: "/aeronaves",
  },
  {
    image: "/skytech/confidence-hangar-fleet.webp",
    alt: "Varias aeronaves estacionadas dentro de un hangar",
    title: "Cada viaje comienza con confianza.",
    copy: "Cuidamos cada detalle de la experiencia, desde el primer contacto hasta llegar a tu destino.",
    link: "Conoce nuestros servicios",
    href: "/mantenimiento",
  },
  {
    image: "/skytech/confidence-aw109-flight-alt.webp",
    alt: "Helicóptero Leonardo AW109 en vuelo lateral",
    title: "Una nueva forma de llegar.",
    copy: "Unimos aeronave, tripulación y destino en una operación coordinada de principio a fin.",
    link: "Hablemos de tu operación",
    href: "/gestoria-y-asesoria",
  },
]

export function ExperienceHighlights() {
  const section = useRef<HTMLElement>(null)
  const finaleRef = useRef<HTMLDivElement>(null)
  const [desktopMotion, setDesktopMotion] = useState(false)
  const [cloudAtlasReady, setCloudAtlasReady] = useState(false)
  const [textMorphInView, setTextMorphInView] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(min-width: 901px)")
    const update = () => setDesktopMotion(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    const finale = finaleRef.current
    if (!finale) return

    const preloader = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        void loadCloudAtlas()
        void loadTextMorph()
        preloader.disconnect()
      },
      { rootMargin: "2400px 0px" }
    )
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setCloudAtlasReady(true)
        observer.disconnect()
      },
      { rootMargin: "1500px 0px" }
    )
    const textObserver = new IntersectionObserver(
      ([entry]) => setTextMorphInView(Boolean(entry?.isIntersecting)),
      { rootMargin: "700px 0px" }
    )
    preloader.observe(finale)
    observer.observe(finale)
    textObserver.observe(finale)
    return () => {
      preloader.disconnect()
      observer.disconnect()
      textObserver.disconnect()
    }
  }, [])

  useEffect(() => {
    const root = section.current
    if (
      !root ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !desktopMotion
    ) return

    const heading = root.querySelector<HTMLElement>(".experience-heading")
    const title = root.querySelector<HTMLElement>(".experience-heading h2")
    const sticky = root.querySelector<HTMLElement>(".experience-sticky")
    const copyStack = root.querySelector<HTMLElement>(".experience-copy-stack")
    const images = Array.from(
      root.querySelectorAll<HTMLElement>(".experience-slide-image")
    )
    const copies = Array.from(root.querySelectorAll<HTMLElement>(".experience-copy"))
    const finale = root.querySelector<HTMLElement>(".experience-finale")
    if (
      !heading ||
      !title ||
      !sticky ||
      !copyStack ||
      !finale ||
      images.length !== slides.length ||
      copies.length !== slides.length
    ) {
      return
    }

    const clamp = gsap.utils.clamp(0, 1)
    let frame = 0
    let desktopTitleFitScale = 1

    const measureDesktopTitle = () => {
      const measurement = title.cloneNode(true) as HTMLElement
      measurement.removeAttribute("id")
      Object.assign(measurement.style, {
        position: "fixed",
        left: "-10000px",
        top: "0",
        width: "max-content",
        maxWidth: "none",
        whiteSpace: "nowrap",
        transform: "none",
        visibility: "hidden",
      })
      heading.appendChild(measurement)
      const naturalWidth = measurement.getBoundingClientRect().width
      measurement.remove()
      desktopTitleFitScale = naturalWidth
        ? Math.min(1.6, (window.innerWidth * 0.94) / naturalWidth)
        : 1
    }

    measureDesktopTitle()

    const render = () => {
      frame = 0
      const rect = root.getBoundingClientRect()
      const scrollLength = Math.max(1, root.offsetHeight - window.innerHeight)
      const progress = clamp(-rect.top / scrollLength)
      const titleStartScale = desktopTitleFitScale * 0.22
      const titlePeakScale = desktopTitleFitScale
      const titleGrow = clamp(
        1 - sticky.getBoundingClientRect().top / window.innerHeight
      )
      const contentReveal = clamp((titleGrow - 0.96) / 0.04)
      const paletteProgress = gsap.parseEase("power2.in")(
        clamp((titleGrow - 0.96) / 0.04)
      )
      // Keep the image handoff on the same scroll timeline as the sticky title.
      const sceneProgress = progress
      // Let the headline clear the image path before the opening photograph reaches it.
      const titleExit = gsap.parseEase("power2.out")(
        clamp((sceneProgress - 0.15) / 0.04)
      )
      gsap.set([root, sticky], {
        backgroundColor: gsap.utils.interpolate(
          "#1651E0",
          "#FFFFFF",
          paletteProgress
        ),
      })
      gsap.set(heading, {
        autoAlpha: 1 - titleExit,
        y: -window.innerHeight * 0.38 * titleExit,
      })
      gsap.set(title, {
        xPercent: -50,
        scale: titleStartScale + (titlePeakScale - titleStartScale) * titleGrow,
        y: 0,
        color: gsap.utils.interpolate("#FFFFFF", "#0D131A", paletteProgress),
      })
      gsap.set(
        root.querySelectorAll(".experience-copy h3, .experience-copy .text-link"),
        {
          color: gsap.utils.interpolate("#FFFFFF", "#0D131A", paletteProgress),
        }
      )
      gsap.set(root.querySelectorAll(".experience-copy > p"), {
        color: gsap.utils.interpolate("#FFFFFF", "#384b4f", paletteProgress),
      })
      const viewportWidth = window.innerWidth
      const viewportHeight = window.innerHeight
      const main = {
        left: viewportWidth * 0.267,
        top: viewportHeight * 0.016,
        width: viewportWidth * 0.467,
        height: viewportHeight * 0.968,
      }
      const miniLeft = {
        left: viewportWidth * 0.164,
        top: viewportHeight * 0.016,
        width: viewportWidth * 0.0885,
        height: viewportHeight * 0.184,
      }
      const miniRight = {
        left: viewportWidth * 0.747,
        top: viewportHeight * 0.8,
        width: viewportWidth * 0.0885,
        height: viewportHeight * 0.184,
      }
      const bottomSeed = {
        left: viewportWidth * 0.733,
        top: viewportHeight * 0.989,
        width: 0,
        height: 0,
      }
      const incomingSeed = {
        left: viewportWidth * 0.835,
        top: viewportHeight * 0.984,
        width: 0,
        height: 0,
      }
      const mobile = viewportWidth <= 700
      const mobileMain = {
        left: viewportWidth * 0.14,
        top: viewportHeight * 0.6,
        width: viewportWidth * 0.72,
        height: viewportHeight * 0.37,
      }
      const mobileLeft = {
        left: viewportWidth * 0.06,
        top: viewportHeight * 0.38,
        width: viewportWidth * 0.18,
        height: viewportHeight * 0.16,
      }
      const mobileRight = {
        left: viewportWidth * 0.76,
        top: viewportHeight * 0.38,
        width: viewportWidth * 0.18,
        height: viewportHeight * 0.16,
      }

      const enteringFrom = mobile ? mobileRight : miniRight
      const openingImageFrom = mobile ? mobileRight : bottomSeed
      const leavingTo = mobile ? mobileLeft : miniLeft
      const zeroAtThumbnail = incomingSeed
      const openingGrowEase = (amount: number) => {
        return sampledProgress(
          amount,
          [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1],
          [0, 0.0017, 0.0093, 0.0253, 0.0481, 0.0793, 0.1172, 0.1627, 0.2167, 0.2774, 0.3457, 0.4216, 0.505, 0.5953, 0.6939, 0.7985, 0.8968, 0.989, 1, 1, 1]
        )
      }
      const openingXProgress = (amount: number) => {
        const stops = [0, 0.25, 0.5, 0.75, 1]
        const values = [0, 0.54, 0.672, 0.899, 1]
        const stop = stops.findIndex((point) => amount <= point)
        const index = Math.max(1, stop === -1 ? stops.length - 1 : stop)
        const fromStop = stops[index - 1] ?? 0
        const toStop = stops[index] ?? 1
        const local = (amount - fromStop) / (toStop - fromStop)
        const from = values[index - 1] ?? 0
        const to = values[index] ?? from
        return from + (to - from) * local
      }
      const sampledProgress = (amount: number, stops: number[], values: number[]) => {
        const stop = stops.findIndex((point) => amount <= point)
        const index = Math.max(1, stop === -1 ? stops.length - 1 : stop)
        const fromStop = stops[index - 1] ?? 0
        const toStop = stops[index] ?? 1
        const local = (amount - fromStop) / (toStop - fromStop)
        const from = values[index - 1] ?? 0
        const to = values[index] ?? from
        return from + (to - from) * local
      }
      const offLeft = {
        ...leavingTo,
        left: leavingTo.left - viewportWidth * 0.014,
        width: 0,
        height: 0,
      }

      gsap.set(copyStack, {
        left: miniRight.left,
      })

      images.forEach((image, index) => {
        const copy = copies[index]
        if (!copy) return
        const imageDestination = mobile
          ? mobileMain
          : main
        let geometry = zeroAtThumbnail
        let imageVisible = 0

        if (index === 0) {
          if (sceneProgress < 0.2) {
            const enterAmount = clamp(sceneProgress / 0.2)
            const sizeProgress = openingGrowEase(enterAmount)
            geometry = {
              left: gsap.utils.interpolate(
                openingImageFrom.left,
                main.left,
                mobile ? sizeProgress : openingXProgress(enterAmount)
              ),
              top: gsap.utils.interpolate(openingImageFrom.top, main.top, sizeProgress),
              width: gsap.utils.interpolate(openingImageFrom.width, main.width, sizeProgress),
              height: gsap.utils.interpolate(openingImageFrom.height, main.height, sizeProgress),
            }
            imageVisible = 1
          } else if (sceneProgress < 0.33) {
            geometry = main
            imageVisible = 1
          } else if (sceneProgress < 0.45) {
            const exitAmount = sampledProgress(
              clamp((sceneProgress - 0.33) / 0.12),
              [0, 0.167, 0.583, 1],
              [0, 0.13, 0.533, 1]
            )
            geometry = interpolate(main, leavingTo, exitAmount)
            imageVisible = 1
          } else if (sceneProgress < 0.56) {
            geometry = leavingTo
            imageVisible = 1
          } else if (sceneProgress < 0.73) {
            const exitAmount = sampledProgress(
              clamp((sceneProgress - 0.56) / 0.17),
              [0, 0.235, 0.529, 0.824, 0.882, 0.941, 1],
              [0, 0.04, 0.284, 0.751, 0.867, 0.991, 1]
            )
            geometry = interpolate(leavingTo, offLeft, exitAmount)
            imageVisible = 1
          }
        } else if (index === 1) {
          if (sceneProgress >= 0.08 && sceneProgress < 0.2) {
            const enterAmount = sampledProgress(
              clamp((sceneProgress - 0.08) / 0.12),
              [0, 0.167, 0.583, 1],
              [0, 0.098, 0.778, 1]
            )
            geometry = interpolate(zeroAtThumbnail, enteringFrom, enterAmount)
            imageVisible = 1
          } else if (sceneProgress >= 0.2 && sceneProgress < 0.33) {
            geometry = enteringFrom
            imageVisible = 1
          } else if (sceneProgress >= 0.33 && sceneProgress < 0.5) {
            const enterAmount = sampledProgress(
              clamp((sceneProgress - 0.33) / 0.17),
              [0, 0.118, 0.412, 0.706, 1],
              [0, 0.151, 0.483, 0.968, 1]
            )
            const horizontalProgress = enterAmount
            const widthProgress = enterAmount
            const verticalProgress = enterAmount
            const heightProgress = enterAmount
            geometry = {
              left: gsap.utils.interpolate(
                enteringFrom.left,
                imageDestination.left,
                horizontalProgress
              ),
              width: gsap.utils.interpolate(
                enteringFrom.width,
                imageDestination.width,
                widthProgress
              ),
              top: gsap.utils.interpolate(
                enteringFrom.top,
                imageDestination.top,
                verticalProgress
              ),
              height: gsap.utils.interpolate(
                enteringFrom.height,
                imageDestination.height,
                heightProgress
              ),
            }
            imageVisible = 1
          } else if (sceneProgress >= 0.5 && sceneProgress < 0.6) {
            geometry = imageDestination
            imageVisible = 1
          } else if (sceneProgress >= 0.58 && sceneProgress < 0.72) {
            const exitAmount = sampledProgress(
              clamp((sceneProgress - 0.58) / 0.14),
              [0, 0.143, 0.5, 0.857, 0.929, 1],
              [0, 0.015, 0.24, 0.736, 0.867, 1]
            )
            geometry = interpolate(imageDestination, leavingTo, exitAmount)
            imageVisible = 1
          } else if (sceneProgress >= 0.72) {
            geometry = leavingTo
            imageVisible = 1
          }
        } else if (sceneProgress >= 0.36 && sceneProgress < 0.5) {
          const enterAmount = sampledProgress(
            clamp((sceneProgress - 0.36) / 0.14),
            [0, 0.286, 0.643, 1],
            [0, 0.284, 0.938, 1]
          )
          geometry = interpolate(zeroAtThumbnail, enteringFrom, enterAmount)
          imageVisible = 1
        } else if (sceneProgress >= 0.5 && sceneProgress < 0.56) {
          geometry = enteringFrom
          imageVisible = 1
        } else if (sceneProgress >= 0.56 && sceneProgress < 0.74) {
          const enterAmount = sampledProgress(
            clamp((sceneProgress - 0.56) / 0.18),
            [0, 0.222, 0.5, 0.778, 0.889, 0.944, 1],
            [0, 0.036, 0.246, 0.643, 0.847, 0.943, 1]
          )
          geometry = interpolate(enteringFrom, main, enterAmount)
          imageVisible = 1
        } else if (sceneProgress >= 0.74) {
          geometry = main
          imageVisible = 1
        }

        const focusRadius = mobile ? 20 : 28
        const thumbnailRadius = mobile ? 20 : 22
        const radiusProgress = clamp(geometry.width / Math.max(1, imageDestination.width))
        const borderRadius = thumbnailRadius + (focusRadius - thumbnailRadius) * radiusProgress

        gsap.set(image, {
          ...geometry,
          borderRadius,
          autoAlpha: imageVisible * contentReveal,
        })

        const copyStart = [0.2, 0.45, 0.72][index] ?? 0
        const copyFadeStart = [0.33, 0.58, 0.92][index] ?? 1
        const copyFadeEnd = [0.4, 0.68, 1][index] ?? 1
        const copyIn = clamp((sceneProgress - copyStart) / 0.025)
        const copyOut =
          1 -
          clamp(
            (sceneProgress - copyFadeStart) / (copyFadeEnd - copyFadeStart)
          )
        gsap.set(copy, {
          autoAlpha: copyIn * copyOut * contentReveal,
          y: 12 * (1 - copyIn),
        })
      })

      const endProgress = gsap.parseEase("power2.out")(
        clamp((progress - 0.92) / 0.08)
      )
      gsap.set(finale, { autoAlpha: endProgress })
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render)
    }
    const resize = () => {
      measureDesktopTitle()
      schedule()
    }
    render()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", resize)
    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", resize)
      if (frame) cancelAnimationFrame(frame)
      gsap.set(
        [root, sticky, heading, title, finale, ...images, ...copies],
        { clearProps: "all" }
      )
    }
  }, [desktopMotion])

  useEffect(() => {
    const root = section.current
    if (!root || desktopMotion) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const heading = root.querySelector<HTMLElement>(".experience-heading")
    const title = root.querySelector<HTMLElement>(".experience-heading h2")
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".experience-mobile-card"))
    const images = cards.map((card) => card.querySelector<HTMLElement>("img"))
    const copies = cards.map((card) => card.querySelector<HTMLElement>(".experience-mobile-copy"))
    if (!heading || !title || images.some((image) => !image)) return

    let frame = 0
    const clamp = gsap.utils.clamp(0, 1)
    const render = () => {
      frame = 0
      if (window.innerWidth > 900) {
        gsap.set([root, title, ...images, ...copies].filter(Boolean), { clearProps: "backgroundColor,transform,opacity,visibility" })
        return
      }
      const viewportHeight = window.innerHeight
      // Read the cards' natural positions; transforms must not feed back into scroll progress.
      images.forEach((image) => image && gsap.set(image, { scale: 1, x: 0, y: 0 }))
      copies.forEach((copy) => copy && gsap.set(copy, { y: 0 }))
      const sectionTop = root.getBoundingClientRect().top
      const referenceScale = viewportHeight / 844
      const titleFrames = [
        [844 * referenceScale, 0.25],
        [628 * referenceScale, 0.554],
        [328 * referenceScale, 0.846],
        [128 * referenceScale, 0.956],
        [28 * referenceScale, 0.986],
        [-72 * referenceScale, 0.999],
        [-272 * referenceScale, 0.2],
      ] as const
      const interpolateFrames = (position: number, frames: readonly (readonly [number, number])[]) => {
        if (position >= frames[0][0]) return frames[0][1]
        for (let index = 0; index < frames.length - 1; index += 1) {
          const [fromPosition, fromValue] = frames[index]
          const [toPosition, toValue] = frames[index + 1]
          if (position <= fromPosition && position >= toPosition) {
            const progress = (fromPosition - position) / (fromPosition - toPosition)
            const eased = gsap.parseEase("power2.inOut")(progress)
            return gsap.utils.interpolate(fromValue, toValue, eased)
          }
        }
        return frames[frames.length - 1][1]
      }
      const titleScale = reduceMotion ? 1 : interpolateFrames(sectionTop, titleFrames)
      const titleExit = reduceMotion
        ? 0
        : clamp((-sectionTop - 120 * referenceScale) / (152 * referenceScale))
      const palette = gsap.parseEase("power2.inOut")(
        clamp((-sectionTop - 28 * referenceScale) / (44 * referenceScale))
      )
      const background = gsap.utils.interpolate("#1651E0", "#FFFFFF", palette)
      const titleColor = gsap.utils.interpolate("#FFFFFF", "#0D131A", palette)
      gsap.set(root, { backgroundColor: background })
      gsap.set(heading, {
        autoAlpha: reduceMotion ? 1 : 1 - titleExit,
        y: reduceMotion ? 0 : -heading.offsetHeight * titleExit,
      })
      gsap.set(title, {
        scale: titleScale,
        y: 0,
        autoAlpha: 1,
        color: titleColor,
        transformOrigin: "center top",
      })
      gsap.set(
        root.querySelectorAll(".experience-mobile-copy h3, .experience-mobile-copy .text-link"),
        { color: titleColor }
      )
      gsap.set(root.querySelectorAll(".experience-mobile-copy > p"), {
        color: gsap.utils.interpolate("#FFFFFF", "#384b4f", palette),
      })

      images.forEach((image, index) => {
        if (!image) return
        const rect = image.getBoundingClientRect()
        const proximity = clamp(
          1 - Math.abs(rect.top - viewportHeight * 0.42) / (viewportHeight * 0.7)
        )
        const scale = reduceMotion ? 1 : 0.96 + proximity * 0.04
        gsap.set(image, {
          scale,
          autoAlpha: reduceMotion ? 1 : 0.72 + proximity * 0.28,
          transformOrigin: index % 2 === 0 ? "left center" : "right center",
        })
        const copy = copies[index]
        if (copy) {
          const copyTop = copy.getBoundingClientRect().top
          const copyProximity = clamp(
            1 - Math.abs(copyTop - viewportHeight * 0.5) / (viewportHeight * 0.75)
          )
          gsap.set(copy, {
            autoAlpha: reduceMotion ? 1 : 0.55 + copyProximity * 0.45,
            y: reduceMotion ? 0 : 8 * (1 - copyProximity),
          })
        }
      })
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render)
    }
    render()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      if (frame) cancelAnimationFrame(frame)
      gsap.set([root, title, ...images, ...copies].filter(Boolean), { clearProps: "backgroundColor,transform,opacity,visibility" })
    }
  }, [desktopMotion])

  return (
    <section id="experience-highlights" ref={section} className="experience-highlights" aria-labelledby="experience-title">
      <div className="experience-track">
        <div className="experience-sticky">
          <div className="experience-heading">
          <h2 id="experience-title">Confianza que eleva.</h2>
          </div>
          <div className="experience-slide-stage" aria-label="Mantenimiento AW109, motores Pratt & Whitney y gestoría de helipuertos">
            {slides.map((slide, index) => (
              <img
                key={slide.image}
                className="experience-slide-image"
                src={slide.image}
                alt={slide.alt}
                style={{ zIndex: slides.length - index }}
                loading="eager"
              />
            ))}
          </div>
          <div className="experience-copy-stack" aria-live="polite">
            {slides.map((slide) => (
              <article className="experience-copy" key={slide.image}>
                <h3>{slide.title}</h3>
                <p>{slide.copy}</p>
                <a className="text-link landing-action" href={slide.href}>
                  {slide.link} <ArrowUpRightIcon className="ml-1 inline-block h-4 w-4 shrink-0 align-middle" />
                </a>
              </article>
            ))}
          </div>
          <div className="experience-mobile-list">
            {slides.map((slide) => (
              <article className="experience-mobile-card" key={slide.image}>
                <img src={slide.image} alt={slide.alt} loading="lazy" />
                <div className="experience-mobile-copy">
                  <h3>{slide.title}</h3>
                  <p>{slide.copy}</p>
                  <a className="text-link landing-action" href={slide.href}>{slide.link} <ArrowUpRightIcon className="ml-1 inline-block h-4 w-4 shrink-0 align-middle" /></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <div className="experience-finale" ref={finaleRef}>
        {cloudAtlasReady && (
          <CloudAtlas
            className="experience-finale-cloud-atlas"
            pointerTargetRef={finaleRef}
            backgroundColor="#5FBDFF"
            colors={["#FFF3E8", "#FFFBF4"]}
            anchor="bottom"
            height={1.4}
            coverage={0.5}
            density={0.56}
            scale={0.85}
            towers={1}
            opacity={0.9}
            wind={1.05}
            billow={1}
            speed={1.35}
            resolution={desktopMotion ? 0.64 : 0.4}
            interactive
            cursorStrength={1}
            cursorRadius={0.16}
            seed={4}
            alwaysRun
          />
        )}
        <h3
          className="experience-finale-heading"
          aria-label="Mantenimiento AW109 y motores Pratt & Whitney. Gestoría de aeronaves y helipuertos."
        >
          {textMorphInView ? (
            <TextMorph
              className="experience-finale-title"
              words={finalePhrases}
              color="#FFFFFF"
              morphColor="#5FBDFF"
              fontWeight={750}
              tint={0.28}
              align="center"
              morph="liquid"
              duration={0.58}
              stagger={0.12}
              staggerFrom="start"
              travel={0.42}
              goo={0.1}
              swell={0.02}
              softness={0.78}
              scale={0.035}
              trigger="auto"
              interval={2.4}
              loop
              intro={false}
              startOnView
              quality={desktopMotion ? 0.62 : 0.5}
            />
          ) : (
            <span className="experience-finale-title">La confianza que eleva.</span>
          )}
        </h3>
        <a className="experience-finale-link landing-action" href="#servicios">
          Conoce nuestras capacidades <span aria-hidden="true"><ArrowUpRightIcon /></span>
        </a>
      </div>
    </section>
  )
}

function interpolate(
  from: { left: number; top: number; width: number; height: number },
  to: { left: number; top: number; width: number; height: number },
  amount: number
) {
  return {
    left: from.left + (to.left - from.left) * amount,
    top: from.top + (to.top - from.top) * amount,
    width: from.width + (to.width - from.width) * amount,
    height: from.height + (to.height - from.height) * amount,
  }
}
