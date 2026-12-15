import { Mail } from "lucide-react"

const emailAddress = "contacto@skytechhelicopters.com"
const emailLabel = `Escribir a ${emailAddress}`

type EmailLinkProps = {
  className?: string
  iconOnly?: boolean
  label?: string
}

export function EmailLink({
  className = "",
  iconOnly = false,
  label = "Correo",
}: EmailLinkProps) {
  return (
    <a
      className={`email-link ${className}`.trim()}
      href={`mailto:${emailAddress}`}
      aria-label={emailLabel}
      title={emailLabel}
    >
      <Mail size={17} strokeWidth={2} aria-hidden="true" />
      {!iconOnly ? <span>{label}</span> : null}
    </a>
  )
}
