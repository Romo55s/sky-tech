import { AviationPageShell } from "@/components/AviationInfoPage";
import Hero40 from "@/components/blocks/hero-40";
import Showcase10 from "@/components/blocks/showcase-10";
import Cta4 from "@/components/blocks/cta-4";

export const metadata = { title: "Aeronaves AW109 | Sky Tech Helicopters", description: "Mantenimiento y especialización para Leonardo AW109 Echo, Grand y GrandNew." };
export default function AircraftPage() { return <AviationPageShell>
  <Hero40 title="Especialistas en la familia AW109." description="Conoce las variantes Echo, Grand y GrandNew. Revisamos contigo el servicio que requiere tu operación." primaryHref="/contacto" primaryLabel="Consultar mi aeronave" secondaryHref="/mantenimiento" secondaryLabel="Servicios técnicos" panels={[
    { title: "AW109 Echo", image: "/skytech/confidence-aw109-flight-alt.webp", alt: "Helicóptero de la familia AW109 estacionado en plataforma" },
    { title: "AW109 Grand", image: "/skytech/confidence-hangar-fleet.webp", alt: "Helicópteros en un hangar amplio" },
    { title: "AW109 GrandNew", image: "/skytech/confidence-aw109-flight.webp", alt: "Helicóptero ligero en vuelo" },
  ]} />
  <Showcase10 /><Cta4 />
</AviationPageShell>; }
