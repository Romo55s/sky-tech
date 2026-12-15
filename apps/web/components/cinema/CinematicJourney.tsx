"use client"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Lenis from "lenis"
import { setActiveLenis } from "@/lib/lenisInstance"
import { smoothScrollToId } from "@/lib/smoothScrollToId"
import { FRAME_COUNT, scenes, framePath } from "./scenes"
import NextImage from "next/image"
import ArrowUpRightIcon from "@/components/ArrowUpRightIcon"

export function CinematicJourney() {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [heroWordOne, heroWordTwo, ...heroEnding] = scenes[0].title.split(" ")
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const lenis = new Lenis({
      lerp: 0.35,
      respectReducedMotion: true,
    })
    const updateScrollTrigger = () => ScrollTrigger.update()
    const rafLenis = (time: number) => lenis.raf(time * 1000)
    lenis.on("scroll", updateScrollTrigger)
    gsap.ticker.add(rafLenis)
    gsap.ticker.lagSmoothing(0)
    setActiveLenis(lenis)
    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return

      const source = event.target
      const anchor = source instanceof Element
        ? source.closest<HTMLAnchorElement>("a[href]")
        : null
      if (!anchor || anchor.target === "_blank") return

      const url = new URL(anchor.href, window.location.href)
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        !url.hash
      ) return

      const id = decodeURIComponent(url.hash.slice(1))
      if (!document.getElementById(id)) return

      event.preventDefault()
      smoothScrollToId(id, {
        reducedMotion: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches,
        minDuration: 0.75,
        maxDuration: 7.5,
      })
    }
    document.addEventListener("click", handleAnchorClick, true)

    const el = root.current!,
      c = canvas.current!,
      ctx = c.getContext("2d")!
    const media = el.querySelector<HTMLElement>(".stage-media")
    const cloudLoop = el.querySelector<HTMLVideoElement>(".cloud-loop")
    const blueLockup = el.querySelector<HTMLElement>(".hero-blue-lockup")
    if (
      cloudLoop &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      void cloudLoop.play().catch(() => {})
    }
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = "high"
    const cache = new Map<number, HTMLImageElement>()
    let desired = 1,
      disposed = false,
      drawRequest = 0,
      restoreRefreshFrame = 0,
      scrollDirection = 1,
      firstFrameReady = false,
      cloudFrozen = false
    let syncHandoffState = () => {}
    let compactStory = window.matchMedia("(max-width: 700px)").matches

    function paint() {
      drawRequest = 0
      const frame = Math.round(Math.max(1, Math.min(FRAME_COUNT, desired)))
      let img = cache.get(frame)
      if (!img?.complete || !img.naturalWidth) {
        for (let offset = 1; offset <= 4; offset++) {
          const before = cache.get(frame - offset)
          const after = cache.get(frame + offset)
          if (before?.complete && before.naturalWidth) {
            img = before
            break
          }
          if (after?.complete && after.naturalWidth) {
            img = after
            break
          }
        }
      }
      if (!img?.complete || !img.naturalWidth) return

      const drawImage = (image: HTMLImageElement) => {
        const scale = Math.max(c.width / image.width, c.height / image.height)
        ctx.drawImage(
          image,
          (c.width - image.width * scale) / 2,
          (c.height - image.height * scale) / 2,
          image.width * scale,
          image.height * scale
        )
      }

      ctx.clearRect(0, 0, c.width, c.height)
      drawImage(img)
      if (!firstFrameReady) {
        firstFrameReady = true
        syncHandoffState()
        ScrollTrigger.update()
      }
    }

    function schedulePaint() {
      if (!drawRequest) drawRequest = requestAnimationFrame(paint)
    }

    function resizeCanvas() {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5)
      const width = Math.round(window.innerWidth * scale)
      const height = Math.round(window.innerHeight * scale)
      if (c.width === width && c.height === height) return
      c.width = width
      c.height = height
      schedulePaint()
    }

    function draw(n: number) {
      if (n !== desired) scrollDirection = n > desired ? 1 : -1
      desired = n
      schedulePaint()
      const lookAhead = window.matchMedia("(max-width: 700px)").matches
        ? 24
        : 48
      const lookBehind = 4
      const framesBehind = scrollDirection > 0 ? lookBehind : lookAhead
      const framesAhead = scrollDirection > 0 ? lookAhead : lookBehind
      const first = Math.max(1, Math.floor(n) - framesBehind)
      const last = Math.min(FRAME_COUNT, Math.ceil(n) + framesAhead)
      for (let i = first; i <= last; i++) {
        if (!cache.has(i)) {
          const im = new Image()
          cache.set(i, im)
          im.onload = () => {
            if (
              !disposed &&
              (Math.floor(desired) === i || Math.ceil(desired) === i)
            ) {
              schedulePaint()
            }
          }
          im.src = framePath(i)
        }
      }
      for (const [k, img] of cache) {
        const keepBehind = scrollDirection > 0 ? 8 : lookAhead
        const keepAhead = scrollDirection > 0 ? lookAhead + 4 : 8
        if (
          (k < Math.floor(n) - keepBehind ||
            k > Math.ceil(n) + keepAhead) &&
          img.complete
        ) {
          cache.delete(k)
        }
      }
    }
    resizeCanvas()
    draw(1)
    const resize = () => {
      compactStory = window.matchMedia("(max-width: 700px)").matches
      resizeCanvas()
      draw(desired)
      lenis.resize()
      ScrollTrigger.refresh()
    }
    window.addEventListener("resize", resize)
    const refreshRestoredPage = () => {
      if (restoreRefreshFrame) cancelAnimationFrame(restoreRefreshFrame)
      restoreRefreshFrame = requestAnimationFrame(() => {
        restoreRefreshFrame = 0
        lenis.scrollTo(window.scrollY, { immediate: true })
        lenis.resize()
        ScrollTrigger.refresh()
        ScrollTrigger.update()
        syncHandoffState()
      })
    }
    window.addEventListener("pageshow", refreshRestoredPage)
    window.addEventListener("load", refreshRestoredPage)
    const mm = gsap.matchMedia()

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const total = scenes.reduce((a, s) => a + s.distance, 0)
      // Joby's opening journey spans about twelve viewport heights. Keep this
      // overall runway fixed; chapter lengths control how long each moment holds.
      el.style.setProperty(
        "--distance",
        "calc(1100vh + 100svh)"
      )
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      })
      if (media) {
        // Keep the top edge square; only the lower corners round in the
        // final welcome composition.
        gsap.set(media, { yPercent: 0, autoAlpha: 1 })
        gsap.set(c, { autoAlpha: 0 })
        if (cloudLoop) gsap.set(cloudLoop, { autoAlpha: 1 })
        // Keep the cabin photograph still while its cloud layer loops. Begin
        // the frame-sequence handoff with the first scroll movement so frames
        // 1–20 remain visible as the cabin opens into the sky chapter.
        if (cloudLoop) {
          const handoff = { progress: 0 }
          syncHandoffState = () => {
            const progress = handoff.progress
            if (progress <= 0.001) {
              if (cloudFrozen) {
                cloudLoop.currentTime = 0
                void cloudLoop.play().catch(() => {})
                cloudFrozen = false
              }
              c.style.opacity = "0"
              c.style.visibility = "hidden"
              cloudLoop.style.opacity = "1"
              cloudLoop.style.visibility = "visible"
              return
            }

            if (!cloudFrozen) {
              cloudFrozen = true
              cloudLoop.pause()
            }

            if (!firstFrameReady) return
            c.style.visibility = "visible"
            c.style.opacity = "1"
            cloudLoop.style.opacity = "0"
            cloudLoop.style.visibility = "hidden"
          }

          tl.to(
            handoff,
            {
              progress: 1,
              duration: 0.55,
              ease: "none",
              onUpdate: syncHandoffState,
            },
            0
          )
        }
        tl.to(
          media,
          {
            borderTopLeftRadius: 0,
            borderTopRightRadius: 0,
            borderBottomRightRadius: window.matchMedia("(max-width: 700px)").matches
              ? "56px"
              : "100px",
            borderBottomLeftRadius: window.matchMedia("(max-width: 700px)").matches
              ? "56px"
              : "100px",
            duration: 0.5,
            ease: "none",
          },
          Math.max(0, total - (scenes[scenes.length - 1]?.distance ?? 0))
        )
      }
      if (blueLockup) {
        gsap.set(blueLockup, { autoAlpha: 1 })
        // Hold the centered identity with the split headline, then hand off
        // to the next chapter as the window scene exits.
        tl.to(
          blueLockup,
          {
            autoAlpha: 0,
            duration: 0.25,
            ease: "none",
          },
          Math.max(0, scenes[0].distance - 0.55)
        )
      }
      let at = 0
      scenes.forEach((s, i) => {
        const frame = { n: s.start }
        tl.to(
          frame,
          {
            n: s.end,
            duration: s.distance,
            ease: "none",
            onUpdate: () => draw(frame.n),
          },
          at
        )
        const copy = el.querySelector(`[data-copy="${i}"]`)
        if (i === 0) {
          gsap.set(copy, { autoAlpha: 1, y: 0 })
        } else {
          const storyText = copy?.querySelectorAll<HTMLElement>(
            "h2, .support, .technical, .text-link"
          )
          tl.fromTo(
            copy,
            {
              autoAlpha: 0,
              y: compactStory ? 28 : 65,
              scale: compactStory ? 0.96 : 1,
            },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: compactStory ? 0.22 : 0.22,
              ease: compactStory ? "power1.out" : "none",
            },
            at
          )
          if (storyText?.length) {
            tl.fromTo(
              storyText,
              {
                autoAlpha: 0,
                y: compactStory ? 12 : 18,
                scale: compactStory ? 0.98 : 1,
              },
              {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                duration: 0.16,
                stagger: compactStory ? 0.035 : 0.06,
                ease: compactStory ? "power1.out" : "none",
              },
              at + 0.035
            )
          }
        }
        if (i < scenes.length - 1) {
          tl.to(
            copy,
            {
              autoAlpha: 0,
              y: compactStory ? -24 : -60,
              scale: compactStory ? 0.98 : 1,
              duration: compactStory ? 0.2 : 0.25,
            },
            at + s.distance - 0.25
          )
        }
        at += s.distance
      })
      ScrollTrigger.refresh()
      syncHandoffState()
    })
    refreshRestoredPage()
    return () => {
      disposed = true
      mm.revert()
      window.removeEventListener("resize", resize)
      window.removeEventListener("pageshow", refreshRestoredPage)
      window.removeEventListener("load", refreshRestoredPage)
      if (restoreRefreshFrame) cancelAnimationFrame(restoreRefreshFrame)
      if (drawRequest) cancelAnimationFrame(drawRequest)
      cache.clear()
      lenis.off("scroll", updateScrollTrigger)
      gsap.ticker.remove(rafLenis)
      lenis.destroy()
      setActiveLenis(null)
      document.removeEventListener("click", handleAnchorClick, true)
    }
  }, [])
  return (
    <div ref={root} className="journey" id="experiencia">
      <div className="stage">
        <div className="stage-media">
          <video
            className="cloud-loop"
            src="/cinema/clouds-v2.mp4"
            poster="/cinema/clouds-v2-poster.jpg"
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
          <canvas ref={canvas} aria-hidden="true" />
          <div className="shade" />
          <section
            data-copy={0}
            className="scene scene-center scene-window"
            aria-label={scenes[0].label}
          >
            <h1 aria-label={scenes[0].title}>
              <span className="hero-title-first">
              {heroWordOne}
              <br />
              {heroWordTwo}
              </span>
              <span className="hero-title-second">
                {heroEnding[0]}
                <br />
                {heroEnding.slice(1).join(" ")}
              </span>
            </h1>
            <div className="hero-details">
              <p>
                Cada vuelo empieza mucho antes del despegue. Coordinación,
                experiencia y atención a cada detalle abren el camino para llegar
                más lejos.
              </p>
              <a
                href="#servicios"
                className="hero-link landing-action"
              >
                Conoce nuestra especialización <span aria-hidden="true">↓</span>
              </a>
            </div>
          </section>
        </div>
        <p className="hero-center-mark hero-blue-lockup" aria-hidden="true">
          <NextImage
            className="hero-brand-logo"
            src="/brand/skytech-wordmark-white.svg"
            alt=""
            width={638}
            height={155}
            priority
          />
        </p>
        {scenes.slice(1).map((s, offset) => {
          const i = offset + 1
          return (
            <section
              key={s.id}
              data-copy={i}
              className={`scene scene-${s.align} scene-${s.id}`}
              aria-label={s.label}
            >
              {s.id === "welcome" ? (
                <div className="scene-welcome-lockup">
                  <h2 aria-label={s.title}>Bienvenido a</h2>
                  <NextImage
                    className="scene-welcome-logo"
                    src="/brand/skytech-wordmark-only-white.svg"
                    alt=""
                    width={636}
                    height={96}
                  />
                </div>
              ) : (
                s.title && <h2>{s.title}</h2>
              )}
            {s.id === "aircraft" && (
              <p className="support">
                Personas, aeronaves y equipos en tierra trabajan en conjunto para
                que cada operación avance con confianza.
              </p>
            )}
            {s.id === "blueprint" && (
              <>
                <p className="support">
                  La experiencia técnica acompaña cada etapa, desde la preparación
                  de la aeronave hasta su regreso a tierra.
                </p>
                <div className="technical">
                  <details>
                    <summary>Mantenimiento de aeronaves</summary>Atención
                    para helicópteros Leonardo AW109 Echo, Grand y GrandNew.
                  </details>
                  <details>
                    <summary>Motores</summary>Servicios para motores Pratt &amp;
                    Whitney.
                  </details>
                </div>
              </>
            )}
            {s.id === "landscape" && (
              <p className="support">
                Un lugar preparado conecta la aeronave con cada nuevo destino.
              </p>
            )}
            {s.id === "approach" && (
              <p className="support">
                Cada llegada cierra un trayecto y prepara el siguiente.
              </p>
            )}
            {s.id === "welcome" && (
              <a href="#servicios" className="text-link landing-action">
                Conoce Sky Tech <ArrowUpRightIcon className="ml-1 inline-block h-4 w-4 shrink-0 align-middle" />
              </a>
            )}
            </section>
          )
        })}
      </div>
    </div>
  )
}
