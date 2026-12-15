import { AviationPageShell } from "@/components/AviationInfoPage";
import Hero16 from "@/components/blocks/hero-16";
import About1 from "@/components/blocks/about-1";
import CTA13 from "@/components/blocks/cta-13";

export const metadata = { title: "Acerca de Sky Tech | Sky Tech Helicopters", description: "Conoce la experiencia de Sky Tech en AW109, motores Pratt & Whitney y atención desde Bosque Real." };
export default function AboutPage() { return <AviationPageShell><Hero16 /><About1 /><CTA13 /></AviationPageShell>; }
