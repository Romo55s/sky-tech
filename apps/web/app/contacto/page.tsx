import Navigation17 from "@/components/blocks/navigation-17"
import Footer1 from "@/components/blocks/footer-1"
import Contact6 from "@/components/blocks/contact-6"
import TiltedCard from "@/components/TiltedCard"
import StaggeredText from "@/components/react-bits/staggered-text"
import { RequestCallForm } from "@/components/RequestCallForm"
import ArrowUpRightIcon from "@/components/ArrowUpRightIcon"

export const metadata = {
  title: "Contacto | Sky Tech Helicopters",
  description: "Contacta a Sky Tech para mantenimiento, gestoría y asesoría aeronáutica.",
}

export default function ContactPage() {
  return (
    <>
      <a className="skip" href="#contacto">Saltar al contenido</a>
      <Navigation17 />
      <main className="contact-route" id="contacto">
        <section className="contact-route-copy">
          <StaggeredText
            as="span"
            className="contact-route-eyebrow"
            text="CONTACTO DIRECTO"
            segmentBy="chars"
            delay={18}
            duration={0.45}
            blur={false}
          />
          <h1>Hablemos de tu próxima operación.</h1>
          <p>Cuéntanos qué aeronave tienes y qué servicio necesitas. Puedes llamar, escribir o enviarnos los detalles en el formulario.</p>
          <figure className="contact-route-image">
            <TiltedCard
              className="contact-route-image-card"
              imageSrc="/skytech/operations-helipad.webp"
              altText="Helicóptero en una base de operaciones"
              containerHeight="clamp(200px, 27vw, 360px)"
              imageHeight="100%"
              imageWidth="100%"
              rotateAmplitude={5}
              scaleOnHover={1.025}
              glare={0.18}
              shadow={0.38}
              parallax={0.45}
              smoothness={0.72}
              radius={22}
              gyroscope={false}
              showTooltip={false}
              overlayContent={
                <div className="contact-image-caption">
                  <span className="contact-image-caption-label">BASE DE OPERACIONES</span>
                  <span className="contact-image-caption-place">Helicopters Valley · Huixquilucan</span>
                </div>
              }
              displayOverlayContent
            />
          </figure>
          <dl className="contact-route-details">
            <div>
              <dt>Teléfono</dt>
              <dd><a aria-label="Llamar a Sky Tech al +52 56 1097 9746" href="tel:+525610979746">+52 56 1097 9746</a></dd>
            </div>
            <div>
              <dt>Correo electrónico</dt>
              <dd><a aria-label="Enviar correo a contacto@skytechhelicopters.com" href="mailto:contacto@skytechhelicopters.com">contacto@skytechhelicopters.com</a></dd>
            </div>
            <div>
              <dt>Base de operaciones</dt>
              <dd>
                <address>
                  Carretera Río Hondo km 17.5<br />
                  Huixquilucan, Estado de México 52793
                </address>
                <a className="contact-route-map" href="https://maps.google.com/?q=Helipuerto+Helicopters+Valley+Bosque+Real+Huixquilucan" target="_blank" rel="noreferrer">
                  Abrir ubicación en Google Maps <ArrowUpRightIcon />
                </a>
              </dd>
            </div>
            <div>
              <dt>Horario de atención</dt>
              <dd>Lunes a viernes, 9:00–18:00<br />Sábados, 9:00–16:00 · Domingo cerrado</dd>
            </div>
          </dl>
        </section>
        <Contact6><RequestCallForm /></Contact6>
      </main>
      <Footer1 />
    </>
  )
}
