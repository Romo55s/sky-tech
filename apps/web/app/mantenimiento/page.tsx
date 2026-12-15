import { AviationPageShell } from "@/components/AviationInfoPage";
import Hero43 from "@/components/blocks/hero-43";
import Features1 from "@/components/blocks/features-1";
import Gallery1 from "@/components/blocks/gallery-1";
import Logos1 from "@/components/blocks/logos-1";
import ClientList1 from "@/components/blocks/client-list-1";
import CTA14 from "@/components/blocks/cta-14";
import Faq4 from "@/components/blocks/faq-4";

export const metadata = {
  title: "Mantenimiento aeronáutico | Sky Tech Helicopters",
  description:
    "Mantenimiento de helicópteros AW109 clase 2 y motores Pratt & Whitney clase 3.",
};

export default function MaintenancePage() {
  return (
    <AviationPageShell>
      <Hero43 />
      <Features1 />
      <Logos1 />
      <ClientList1 />
      <Gallery1 />
      <CTA14 />
      <Faq4 />
    </AviationPageShell>
  );
}
