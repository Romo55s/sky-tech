import { AviationPageShell } from "@/components/AviationInfoPage";
import Hero16 from "@/components/blocks/hero-16";
import Gallery1, { type Gallery1Project } from "@/components/blocks/gallery-1";
import Cta16 from "@/components/blocks/cta-16";
import Faq4, { type FaqItem } from "@/components/blocks/faq-4";
import Features5 from "@/components/blocks/features-5";

export const metadata = {
  title: "Gestoría y asesoría aeronáutica | Sky Tech Helicopters",
  description:
    "Gestoría de aeronaves y helipuertos: documentación, asesoría para compra y venta, viabilidad, inspecciones y manuales de operación.",
};

const managementAreas: Gallery1Project[] = [
  {
    title: "Gestoría de aeronaves",
    scope: "Trámites y documentación",
    photo: "/skytech/capability-aircraft.webp",
    width: 1600,
    height: 1216,
    alt: "Helicóptero de ala rotativa en plataforma",
    span: "col-span-2 lg:col-span-7",
    frame: "aspect-[4/3] lg:aspect-auto lg:h-[400px]",
  },
  {
    title: "Asesoría para compra y venta",
    scope: "Acompañamiento en cada etapa",
    photo: "/skytech/confidence-hangar-fleet.webp",
    width: 1600,
    height: 1067,
    alt: "Varias aeronaves listas dentro de un hangar",
    span: "col-span-2 lg:col-span-5",
    frame: "aspect-[4/3] lg:aspect-auto lg:h-[400px]",
  },
  {
    title: "Viabilidad de helipuertos",
    scope: "Evaluación del sitio y su entorno",
    photo: "/skytech/capability-helipad.webp",
    width: 1600,
    height: 1067,
    alt: "Helicóptero posado en una plataforma de aterrizaje despejada",
    span: "col-span-2 lg:col-span-4",
    frame: "aspect-[4/3] lg:aspect-auto lg:h-[300px]",
  },
  {
    title: "Trayectorias y obstáculos",
    scope: "Entorno de aproximación y salida",
    photo: "/skytech/pexels-heli-aerial-pad.webp",
    width: 1600,
    height: 1067,
    alt: "Helicóptero sobrevolando una zona urbana para evaluar su entorno de operación",
    span: "col-span-2 lg:col-span-4",
    frame: "aspect-[4/3] lg:aspect-auto lg:h-[300px]",
  },
  {
    title: "Manuales y protocolos SEI",
    scope: "Preparación documental de la operación",
    photo: "/skytech/pexels-heli-crew-hover.webp",
    width: 1200,
    height: 800,
    alt: "Equipo en tierra coordina una operación de helicóptero",
    span: "col-span-2 lg:col-span-4",
    frame: "aspect-[4/3] lg:aspect-auto lg:h-[300px]",
  },
  {
    title: "Inspección de helipuertos",
    scope: "Revisión física y documental",
    photo: "/skytech/capability-gestoria.webp",
    width: 1200,
    height: 800,
    alt: "Instalaciones de una base aeronáutica listas para inspección",
    span: "col-span-2 lg:col-span-7",
    frame: "aspect-[4/3] lg:aspect-auto lg:h-[400px]",
  },
];

const managementFaqs: FaqItem[] = [
  {
    q: "¿Qué servicios incluye la gestoría aeronáutica?",
    a: "Acompañamiento en trámites y documentación de aeronaves, asesoría para compra y venta, evaluación de helipuertos, inspecciones y preparación de manuales y protocolos SEI.",
  },
  {
    q: "¿La gestoría es para aeronaves y helipuertos?",
    a: "Sí. Sky Tech apoya procesos administrativos de aeronaves y proyectos de helipuerto, desde la revisión de documentación hasta la evaluación de condiciones para su operación.",
  },
  {
    q: "¿Pueden evaluar si un terreno es viable para un helipuerto?",
    a: "Se puede revisar el sitio y su entorno, incluyendo trayectorias de aproximación y salida, obstáculos y condiciones relevantes para el proyecto.",
  },
  {
    q: "¿Qué revisan en una inspección de helipuerto?",
    a: "La evaluación puede incluir las condiciones físicas de las instalaciones y su documentación. El alcance se define de acuerdo con el sitio y el objetivo de la inspección.",
  },
  {
    q: "¿También realizan mantenimiento de aeronaves?",
    a: "Sí, Sky Tech cuenta con una sección específica para mantenimiento de helicópteros AW109 y motores Pratt & Whitney. La gestoría y el mantenimiento son servicios distintos y se coordinan según lo que necesites.",
  },
  {
    q: "¿Puedo recibir asesoría antes de comprar o vender una aeronave?",
    a: "Sí. El equipo puede acompañar la revisión y coordinación de documentación durante el proceso de compra o venta.",
  },
];

export default function ManagementPage() {
  return (
    <AviationPageShell>
      <Hero16
        title="Gestoría aeronáutica, de principio a operación."
        description="Acompañamos la gestión de aeronaves y helipuertos con asesoría, documentación y coordinación para avanzar con claridad en cada etapa."
        image="/skytech/operations-helipad.webp"
        imageAlt="Helicóptero en una plataforma de operaciones"
        actionLabel="Conversemos sobre tu operación"
        actionHref="/contacto"
      />
      <Gallery1
        projects={managementAreas}
        heading="Aeronaves y helipuertos, con cada detalle en orden."
        description="Asesoría y gestión para los trámites de aeronaves, la viabilidad de helipuertos y la documentación que acompaña su operación."
        sectionId="gestoria-servicios"
      />
      <Faq4
        title="Preguntas frecuentes de gestoría"
        description="Respuestas claras sobre trámites, helipuertos y el alcance de la asesoría aeronáutica."
        items={managementFaqs}
      />
      <Features5 />
      <Cta16 />
    </AviationPageShell>
  );
}
