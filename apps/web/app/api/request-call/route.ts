const services = new Set([
  "Mantenimiento AW109 (clase 2)",
  "Motores Pratt & Whitney (clase 3)",
  "Gestoría de aeronaves",
  "Gestoría y mantenimiento de helipuertos",
])

export async function POST(request: Request) {
  const data = await request.json().catch(() => null)

  if (
    !data ||
    typeof data.name !== "string" ||
    data.name.trim().length < 2 ||
    data.name.length > 120 ||
    typeof data.email !== "string" ||
    data.email.length > 254 ||
    !/^\S+@\S+\.\S+$/.test(data.email.trim()) ||
    typeof data.phone !== "string" ||
    !/^\d{7,15}$/.test(data.phone) ||
    typeof data.service !== "string" ||
    !services.has(data.service) ||
    (data.message !== undefined &&
      (typeof data.message !== "string" || data.message.length > 3000))
  ) {
    return Response.json({ error: "Invalid request" }, { status: 400 })
  }

  const endpoint = process.env.CONTACT_WEBHOOK_URL
  if (!endpoint) {
    return Response.json(
      { error: "Contact delivery unavailable" },
      { status: 503 }
    )
  }

  try {
    const result = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: data.name.trim(),
        email: data.email.trim(),
        phone: data.phone,
        service: data.service,
        message: (data.message ?? "").trim(),
      }),
      signal: AbortSignal.timeout(10000),
    })

    if (!result.ok) throw new Error("Contact webhook failed")
    return Response.json({ ok: true })
  } catch {
    return Response.json({ error: "Delivery failed" }, { status: 502 })
  }
}
