import ArrowUpRightIcon from "@/components/ArrowUpRightIcon";

export function CompanyEditorial() {
  return (
    <section
      id="nosotros"
      className="company company-story"
      aria-labelledby="company-story-title"
    >
      <img
        className="company-story-image"
        src="/skytech/company-helipad-upscaled.webp"
        alt="Vista aérea de un helipuerto y su hangar"
        loading="lazy"
      />
      <div className="company-story-shade" aria-hidden="true" />
      <div className="company-heading">
        <p className="eyebrow">Sky Tech Helicopters</p>
        <h2 id="company-story-title">El cielo nunca fue el límite.</h2>
        <div className="company-story-actions">
          <a className="landing-action" href="#capacidades">Ver capacidades <ArrowUpRightIcon className="ml-1 inline-block h-4 w-4 shrink-0 align-middle" /></a>
          <a className="landing-action" href="#contacto">Contactar a Sky Tech</a>
        </div>
      </div>
      <div className="company-body">
        <p className="company-intro">
          Mantenimiento para la familia AW109 y motores Pratt &amp; Whitney
          PW206C y PW207C, en Helicopters Valley o en la base de la aeronave.
        </p>
        <div className="expertise-strip">
          <div>
            <span>Familia atendida</span>
            <strong>AW109</strong>
            <p>Echo · Grand · GrandNew</p>
          </div>
          <div>
            <span>Motores</span>
            <strong>PW206C / PW207C</strong>
            <p>Pratt &amp; Whitney · clase 3</p>
          </div>
        </div>
        <p className="company-clients">
          <span>Experiencia con</span> Gobierno del Estado de San Luis Potosí ·
          CONAGUA · Vjet · Aerowin
        </p>
      </div>
    </section>
  )
}
