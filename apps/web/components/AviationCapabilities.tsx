import DepthImage from "./DepthImage"
import ArrowUpRightIcon from "./ArrowUpRightIcon"
import styles from "./AviationCapabilities.module.css"

const repairImage = "/skytech/capability-engine.webp"
const aircraftImages = [
  {
    src: "/skytech/confidence-aw109-flight-alt.webp",
    alt: "Helicóptero Agusta Grand de la familia AW109 estacionado en plataforma, con la puerta abierta.",
  },
  {
    src: "/skytech/pexels-heli-pad.webp",
    alt: "Helicóptero civil estacionado en una plataforma.",
  },
  {
    src: "/skytech/pexels-heli-flight.webp",
    alt: "Helicóptero civil en vuelo sobre el paisaje.",
  },
]
const helipadImages = [
  {
    src: "/skytech/pexels-heli-urban-pad.webp",
    alt: "Helicóptero estacionado en una plataforma urbana al atardecer.",
  },
  {
    src: "/skytech/pexels-heli-ground-crew.webp",
    alt: "Personal de tierra coordina la llegada de un helicóptero.",
  },
  {
    src: "/skytech/pexels-heli-blue-pad.webp",
    alt: "Helicóptero azul estacionado en una plataforma de aterrizaje.",
  },
]

export function AviationCapabilities() {
  return (
    <div className={styles.capabilities}>
      <section
        className={styles.aircraftInfo}
        id="aeronaves"
        aria-labelledby="aircraft-title"
      >
        <div className={styles.aircraftInfoCopy}>
          <p className={styles.aircraftMake}>Leonardo Helicopters</p>
          <h2 id="aircraft-title">AW109</h2>
          <div className={styles.aircraftVariants}>
            <h3 className={styles.variantsLabel}>Modelos AW109</h3>
            <ul aria-label="Modelos AW109 atendidos">
              <li>Echo</li>
              <li>Grand</li>
              <li>GrandNew</li>
            </ul>
          </div>
          <p className={styles.aircraftNote}>
            ¿Tu aeronave es de otro modelo? Consulta opciones de gestoría y
            asesoría para compra-venta.
          </p>
          <a className={`${styles.textLink} landing-action`} href="#contacto">
            Consultar mantenimiento <span><ArrowUpRightIcon /></span>
          </a>
        </div>
        <div className={styles.aircraftMosaic} role="group" aria-label="Aeronaves y mantenimiento">
          {aircraftImages.map((image, index) => (
            <figure className={`${styles.mosaicImage} ${index === 0 ? styles.mosaicLead : ""}`} key={image.src}>
              <img src={image.src} alt={image.alt} loading={index === 0 ? "eager" : "lazy"} />
            </figure>
          ))}
        </div>
      </section>
      <section
        className={styles.aircraft}
        id="mantenimiento"
        aria-label="Mantenimiento de aeronaves AW109"
      >
        <div className={styles.repairVisual}>
          <DepthImage
            className={styles.repairImage}
            image={repairImage}
            alt="Técnico trabaja sobre un motor aeronáutico durante mantenimiento en hangar."
            depthFromLight={0.5}
            depthSmoothing={5}
            depthContrast={1.25}
            displacement={1.4}
            normalStrength={1.45}
            detail={0.85}
            lightColor="#e8f1ff"
            lightIntensity={4.5}
            falloff={2}
            elevation={0.8}
            ambient={0.3}
            colorPreserve={0.35}
            shadowIntensity={0.55}
            autoOrbit={false}
          />
          <div className={styles.repairShade} aria-hidden="true" />
          <div className={styles.repairCopy}>
            <p className={styles.repairEyebrow}>Servicio especializado de motores</p>
            <h2>Mantenimiento de motores Pratt &amp; Whitney.</h2>
            <p>Servicio para los modelos PW206C y PW207C.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export function HelipadsManagement() {
  return (
    <section
      className={styles.helipads}
      id="gestoria-helipuertos"
      aria-labelledby="helipads-title"
    >
      <div className={styles.helipadsHeading}>
        <h2 id="helipads-title">
          Gestión de
          <br />
          <span>helipuertos</span>
        </h2>
        <div className={styles.helipadMosaic} role="group" aria-label="Helipuertos y operación">
          {helipadImages.map((image, index) => (
            <figure className={`${styles.helipadImage} ${index === 0 ? styles.helipadLead : ""}`} key={image.src}>
              <img src={image.src} alt={image.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
      <div
        className={styles.serviceList}
        role="group"
        aria-label="Alcance de los servicios para helipuertos"
      >
        {[
          [
            "Viabilidad y uso de suelo",
            "Evaluación inicial, dictámenes de uso de suelo y diseño bajo normativa aplicable.",
          ],
          [
            "Permisos aeronáuticos",
            "Tramitología de permisos de construcción y operación ante Aviación Civil.",
          ],
          [
            "Trayectorias y obstáculos",
            "Estudios de trayectorias, obstáculos y superficies limitadoras de obstáculos.",
          ],
          [
            "Manuales y rescate",
            "Elaboración de manuales de operación y protocolos de seguridad y rescate (SEI).",
          ],
          [
            "Inspecciones y documentación",
            "Verificación física y documental de las instalaciones y su operación.",
          ],
        ].map(([title, copy]) => (
          <article className={styles.serviceItem} key={title}>
            <div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
            <span aria-hidden="true"><ArrowUpRightIcon /></span>
          </article>
        ))}
        <a className={`${styles.serviceCta} landing-action`} href="#contacto">
          Consultar gestoría <span><ArrowUpRightIcon /></span>
        </a>
      </div>
    </section>
  )
}
