"use client"

import { useState, type FormEvent } from "react"
import { ArrowUpRight, LoaderCircle } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

const phoneDigits = (value: string) => value.replace(/\D/g, "").slice(0, 15)

export function RequestCallForm() {
  const [status, setStatus] = useState("")
  const [pending, setPending] = useState(false)
  const reduceMotion = useReducedMotion()

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const data = Object.fromEntries(formData) as Record<string, string>
    data.name = String(data.name ?? "").trim()
    data.email = String(data.email ?? "").trim()
    data.phone = phoneDigits(String(data.phone ?? ""))
    data.message = String(data.message ?? "").trim()

    setPending(true)
    setStatus("")
    try {
      const response = await fetch("/api/request-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      setStatus(
        response.ok
          ? "Solicitud recibida. Un especialista se pondrá en contacto contigo."
          : "No fue posible enviar la solicitud. Llámanos al +52 56 1097 9746 o escribe a contacto@skytechhelicopters.com."
      )
    } catch {
      setStatus(
        "Sin conexión. No se pudo enviar la solicitud; vuelve a intentarlo o contáctanos por teléfono o correo."
      )
    } finally {
      setPending(false)
    }
  }

  return (
    <form className="call-request-form" onSubmit={submitRequest}>
      <label>
        Nombre completo
        <input
          name="name"
          autoComplete="name"
          required
          minLength={2}
          maxLength={120}
          pattern={".*\\S.*"}
          title="Escribe tu nombre completo."
        />
      </label>
      <label>
        Correo electrónico
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
        />
      </label>
      <label>
        Teléfono
        <input
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          aria-describedby="phone-hint"
          required
          minLength={7}
          maxLength={15}
          pattern="[0-9]{7,15}"
          title="Escribe entre 7 y 15 dígitos, sin espacios ni símbolos."
          onChange={(event) => {
            const clean = phoneDigits(event.currentTarget.value)
            if (clean !== event.currentTarget.value) {
              event.currentTarget.value = clean
            }
          }}
        />
        <span id="phone-hint" className="field-hint">
          Solo números, de 7 a 15 dígitos.
        </span>
      </label>
      <label>
        Servicio de interés
        <select name="service" required defaultValue="">
          <option value="" disabled>
            Selecciona un servicio
          </option>
          <option>Mantenimiento AW109 (clase 2)</option>
          <option>Motores Pratt &amp; Whitney (clase 3)</option>
          <option>Gestoría de aeronaves</option>
          <option>Gestoría y mantenimiento de helipuertos</option>
        </select>
      </label>
      <label className="full">
        Detalles del servicio
        <textarea name="message" rows={3} maxLength={3000} />
      </label>
      <p className="privacy full">
        Usaremos tus datos únicamente para atender esta solicitud de contacto.
        También puedes comunicarte directamente por teléfono o correo.
      </p>
      <motion.button
        type="submit"
        disabled={pending}
        className="call-button landing-action"
        whileHover={reduceMotion || pending ? undefined : { y: -2, scale: 1.01 }}
        whileTap={reduceMotion || pending ? undefined : { scale: 0.98 }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
        aria-live="polite"
      >
        <span>{pending ? "Enviando solicitud…" : "Solicitar una llamada"}</span>
        {pending ? (
          <LoaderCircle className="submit-spinner" aria-hidden="true" />
        ) : (
          <ArrowUpRight aria-hidden="true" />
        )}
      </motion.button>
      <p role="status" aria-live="polite" className="full">
        {status}
      </p>
    </form>
  )
}
