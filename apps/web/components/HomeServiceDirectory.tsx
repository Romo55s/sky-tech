import ArrowUpRightIcon from "@/components/ArrowUpRightIcon";

const serviceLinks = [
  {
    title: "Mantenimiento aeronáutico",
    copy: "Mantenimiento de helicópteros AW109 clase 2 y motores Pratt & Whitney clase 3.",
    action: "Ver servicios",
    image: "/skytech/confidence-hangar-fleet.webp",
    imageAlt: "Varias aeronaves estacionadas dentro de un hangar.",
    href: "/mantenimiento",
  },
  {
    title: "Gestión de helipuertos",
    copy: "Viabilidad, permisos, estudios y operación de helipuertos.",
    action: "Ver servicios",
    image: "/skytech/service-helipad.webp",
    imageAlt: "Helipuerto preparado para operaciones de helicópteros.",
    href: "/gestoria-y-asesoria",
  },
  {
    title: "Aeronaves AW109",
    copy: "Mantenimiento para Leonardo AW109 Echo, Grand y GrandNew.",
    action: "Ver servicios",
    image: "/skytech/confidence-aw109-flight-alt.webp",
    imageAlt: "Helicóptero AW109 en vuelo.",
    href: "/aeronaves",
  },
]

export function HomeServiceDirectory() {
  return (
    <section className="home-service-directory" aria-labelledby="home-services-title">
      <div className="home-service-heading">
        <div>
          <h2 id="home-services-title">Aeronaves, mantenimiento y helipuertos.</h2>
        </div>
      </div>
      <div className="home-service-cards">
        {serviceLinks.map((service) => (
          <a className="home-service-card landing-action" href={service.href} key={service.title}>
            <img src={service.image} alt={service.imageAlt} loading="lazy" />
            <div className="home-service-card-copy">
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <b aria-hidden="true">{service.action} <ArrowUpRightIcon className="ml-1 inline-block h-5 w-5 shrink-0 align-middle" /></b>
            </div>
          </a>
        ))}
      </div>
      <a className="home-about-link" href="/acerca-de-nosotros">
        Ver experiencia de Sky Tech <ArrowUpRightIcon className="h-4 w-4 shrink-0" />
      </a>
    </section>
  )
}
