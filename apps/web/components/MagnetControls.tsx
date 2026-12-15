"use client"

import { useEffect } from "react"

const MAGNET_TARGETS = [
  "button:not(:disabled):not([aria-disabled='true'])",
  ".landing-action",
  "a[href='#contacto']",
  ".nav-cta",
  ".sky-nav-desktop .desktop-links a",
  ".hero-link",
  ".technology-link",
  ".stories-link",
  ".text-link",
  ".experience-finale-link",
  ".company-story-actions > a",
  ".footer-top > a",
  ".footer-columns a[href='#contacto']",
  ".footer-bottom > a",
  ".sm-panel-contact",
].join(",")

const MAX_OFFSET = 4
const SPRING_STIFFNESS = 360
const SPRING_DAMPING = 33

type MagnetState = {
  element: HTMLElement
  baseTranslate: string
  x: number
  y: number
  targetX: number
  targetY: number
  velocityX: number
  velocityY: number
}

function supportsMagnet() {
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export function MagnetControls() {
  useEffect(() => {
    if (!supportsMagnet()) return

    const states = new Map<HTMLElement, MagnetState>()
    let active: MagnetState | null = null
    let frame = 0
    let lastTime = 0

    const clearState = () => {
      if (!active) return
      active.targetX = 0
      active.targetY = 0
      active = null
    }

    const animate = (time: number) => {
      frame = 0
      const delta = lastTime ? Math.min((time - lastTime) / 1000, 0.032) : 0
      lastTime = time
      for (const [element, spring] of states) {
        const accelerationX =
          (spring.targetX - spring.x) * SPRING_STIFFNESS -
          spring.velocityX * SPRING_DAMPING
        const accelerationY =
          (spring.targetY - spring.y) * SPRING_STIFFNESS -
          spring.velocityY * SPRING_DAMPING

        spring.velocityX += accelerationX * delta
        spring.velocityY += accelerationY * delta
        spring.x += spring.velocityX * delta
        spring.y += spring.velocityY * delta
        element.style.translate = `${spring.x.toFixed(2)}px ${spring.y.toFixed(2)}px`

        if (
          spring.targetX === 0 &&
          spring.targetY === 0 &&
          Math.abs(spring.x) < 0.02 &&
          Math.abs(spring.y) < 0.02 &&
          Math.abs(spring.velocityX) < 0.02 &&
          Math.abs(spring.velocityY) < 0.02
        ) {
          element.style.translate = spring.baseTranslate
          element.removeAttribute("data-magnet-active")
          states.delete(element)
        }
      }

      if (states.size === 0) {
        active = null
        lastTime = 0
        return
      }
      frame = requestAnimationFrame(animate)
    }

    const startFrame = () => {
      if (!frame) frame = requestAnimationFrame(animate)
    }

    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return
      if (!(event.target instanceof Element)) return
      const target = event.target.closest<HTMLElement>(MAGNET_TARGETS)
      if (!target || target === active?.element) return

      clearState()
      let next = states.get(target)
      if (!next) {
        if (target.style.translate) return
        next = {
          element: target,
          baseTranslate: target.style.translate,
          x: 0,
          y: 0,
          targetX: 0,
          targetY: 0,
          velocityX: 0,
          velocityY: 0,
        }
        states.set(target, next)
      }
      active = next
      target.setAttribute("data-magnet-active", "")
      lastTime = 0
      startFrame()
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !active) return
      const bounds = active.element.getBoundingClientRect()
      const halfWidth = Math.max(bounds.width / 2, 1)
      const halfHeight = Math.max(bounds.height / 2, 1)
      let x = ((event.clientX - (bounds.left + halfWidth)) / halfWidth) * MAX_OFFSET
      let y = ((event.clientY - (bounds.top + halfHeight)) / halfHeight) * MAX_OFFSET
      const distance = Math.hypot(x, y)
      if (distance > MAX_OFFSET) {
        x = (x / distance) * MAX_OFFSET
        y = (y / distance) * MAX_OFFSET
      }
      active.targetX = x
      active.targetY = y
      startFrame()
    }

    const onPointerOut = (event: PointerEvent) => {
      if (
        active &&
        event.target instanceof Node &&
        active.element.contains(event.target) &&
        !(event.relatedTarget instanceof Node &&
          active.element.contains(event.relatedTarget))
      ) {
        clearState()
        startFrame()
      }
    }

    const onPointerDown = () => clearState()

    document.addEventListener("pointerover", onPointerOver)
    document.addEventListener("pointermove", onPointerMove, { passive: true })
    document.addEventListener("pointerout", onPointerOut)
    document.addEventListener("pointerdown", onPointerDown, { passive: true })

    return () => {
      document.removeEventListener("pointerover", onPointerOver)
      document.removeEventListener("pointermove", onPointerMove)
      document.removeEventListener("pointerout", onPointerOut)
      document.removeEventListener("pointerdown", onPointerDown)
      cancelAnimationFrame(frame)
      for (const spring of states.values()) {
        spring.element.style.translate = spring.baseTranslate
        spring.element.removeAttribute("data-magnet-active")
      }
    }
  }, [])

  return null
}
