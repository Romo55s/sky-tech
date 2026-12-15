import Navigation17 from "@/components/blocks/navigation-17"
import Footer1 from "@/components/blocks/footer-1"
import { CompanyEditorial } from "@/components/CompanyEditorial"
import {
  TechnologyFeature,
} from "@/components/AviationSections"
import { CinematicJourney } from "@/components/cinema/CinematicJourney"
import { ExperienceHighlights } from "@/components/ExperienceHighlights"
import {
  AviationCapabilities,
  HelipadsManagement,
} from "@/components/AviationCapabilities"
import { OperationsMap } from "@/components/OperationsMap"
import { PageMotion } from "@/components/PageMotion"
import { RequestCallForm } from "@/components/RequestCallForm"
import Contact6 from "@/components/blocks/contact-6"
export default function Page() {
  return (
    <>
      <a className="skip" href="#servicios">
        Saltar a servicios
      </a>
      <Navigation17 />
      <main>
        <CinematicJourney />
        <ExperienceHighlights />
        <OperationsMap />
        <TechnologyFeature />
        <AviationCapabilities />
        <HelipadsManagement />
        <CompanyEditorial />
        <section id="contacto" className="contact">
          <div>
            <h2>
              Mantenimiento y
              <br />
              gestoría para tu
              <br />
              <em>aeronave.</em>
            </h2>
            <p>
              AW109, motores Pratt &amp; Whitney,
              <br />
              gestoría de aeronaves y helipuertos.
            </p>
            <a href="tel:+525610979746">+52 56 1097 9746</a>
            <a href="mailto:contacto@skytechhelicopters.com">
              contacto@skytechhelicopters.com
            </a>
            <address className="contact-address">
              Carretera Río Hondo km 17.5
              <br />
              Huixquilucan, Estado de México 52793
            </address>
            <p className="contact-hours">
              <strong>Horario de atención</strong>
              <br />
              Lunes a viernes, 9:00–18:00 · Sábados, 9:00–16:00
              <br />
              Domingo cerrado
            </p>
          </div>
          <Contact6>
            <RequestCallForm />
          </Contact6>
        </section>
      </main>
      <Footer1 />
      <PageMotion />
    </>
  )
}
