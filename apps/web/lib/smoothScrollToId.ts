import gsap from "gsap"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { getActiveLenis } from "@/lib/lenisInstance"

let activeTween: gsap.core.Tween | undefined
let restoreScrollBehavior: (() => void) | undefined

type SmoothScrollOptions = {
  reducedMotion: boolean
  minDuration: number
  maxDuration: number
}

export function smoothScrollToId(
  id: string,
  { reducedMotion, minDuration, maxDuration }: SmoothScrollOptions
) {
  const target = document.getElementById(id)
  if (!target) return

  const distance = Math.abs(target.getBoundingClientRect().top)
  const duration = reducedMotion
    ? 0
    : gsap.utils.clamp(minDuration, maxDuration, distance / 1100)
  const lenis = getActiveLenis()

  if (lenis) {
    lenis.scrollTo(target, {
      offset: 0,
      duration,
      easing: (progress) =>
        progress < 0.5
          ? 4 * progress ** 3
          : 1 - Math.pow(-2 * progress + 2, 3) / 2,
      immediate: reducedMotion,
      onComplete: () => window.history.replaceState(null, "", `#${id}`),
    })
    return
  }

  activeTween?.kill()
  restoreScrollBehavior?.()
  gsap.registerPlugin(ScrollToPlugin)

  const root = document.documentElement
  const previousBehavior = root.style.scrollBehavior
  root.style.scrollBehavior = "auto"

  let restored = false
  const restore = () => {
    if (restored) return
    restored = true
    root.style.scrollBehavior = previousBehavior
    activeTween = undefined
    restoreScrollBehavior = undefined
  }
  restoreScrollBehavior = restore

  activeTween = gsap.to(window, {
    scrollTo: { y: target, offsetY: 0, autoKill: true, onAutoKill: restore },
    duration,
    ease: reducedMotion ? "none" : "power2.inOut",
    overwrite: "auto",
    onComplete: () => {
      restore()
      window.history.replaceState(null, "", `#${id}`)
    },
    onInterrupt: restore,
  })
}
