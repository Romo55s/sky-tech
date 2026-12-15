import Image from "next/image";
import Link from "next/link";
import DepthImage from "@/components/DepthImage";
import LogoLoop from "@/components/react-bits/logo-loop";
import PrincipleCards from "@/components/react-bits/principle-cards";
import StaggeredText from "@/components/react-bits/staggered-text";
import styles from "./about-1.module.css";
import ArrowUpRightIcon from "@/components/ArrowUpRightIcon";

const CLIENTS = [
  { name: "Fiscalía General del Estado de San Luis Potosí", logo: "/brand/clients/fiscalia-san-luis.webp", width: 170 },
  { name: "CONAGUA", logo: "/brand/clients/conagua.webp", width: 126 },
  { name: "Servicios Aéreos Milenio", logo: "/brand/clients/servicios-aereos-milenio.webp", width: 148 },
  { name: "Vjet", logo: "/brand/clients/vjet.webp", width: 112 },
  { name: "Aerowin", logo: "/brand/clients/aerowin.webp", width: 116 },
];

const PRINCIPLES = [
  {
    title: "Criterio técnico",
    description: "Información directa para evaluar cada necesidad y definir el siguiente paso.",
    image: "/skytech/capability-engine.webp",
    imageAlt: "Motor de helicóptero durante una inspección técnica",
  },
  {
    title: "Coordinación cercana",
    description: "Seguimiento con el operador y atención en la base que requiera la aeronave.",
    image: "/skytech/pexels-heli-ground-crew.webp",
    imageAlt: "Equipo de tierra coordinando una operación de helicóptero",
  },
  {
    title: "Alcance integral",
    description: "Mantenimiento, soporte técnico y gestión administrativa para la operación.",
    image: "/skytech/capability-helipad.webp",
    imageAlt: "Helipuerto preparado para recibir una aeronave",
  },
];

export default function About1() {
  return (
    <section className={styles.about} aria-labelledby="about-page-title">
      <div className={styles.wrap}>
        <header className={styles.intro}>
          <h2 id="about-page-title" className={styles.title}>
            <StaggeredText
              as="span"
              className={styles.titleReveal}
              text="Especialistas en"
              segmentBy="words"
              delay={90}
              duration={0.55}
              blur={false}
            />{" "}
            <span className={styles.keyword}>AW109.</span>
          </h2>
          <p className={styles.lead}>
            Más de 15 años trabajando con la familia Leonardo AW109 y los motores
            Pratt &amp; Whitney PW206C y PW207C. Una especialidad concreta para
            acompañar la operación con criterio técnico y seguimiento cercano.
          </p>
        </header>

        <div className={styles.expertise}>
          <figure className={styles.aircraftPhoto}>
            <Image
              src="/skytech/confidence-aw109-flight-alt.webp"
              alt="Helicóptero Agusta Grand de la familia AW109 en plataforma"
              fill
              sizes="(max-width: 800px) 100vw, 58vw"
              className={styles.coverImage}
            />
            <DepthImage
              image="/skytech/confidence-aw109-flight-alt.webp"
              alt=""
              dpr={1.2}
              displacement={0.015}
              lightIntensity={1.35}
              className={styles.depthImage}
            />
          </figure>

          <div className={styles.expertiseCopy}>
            <h3>Más de quince años con la familia <span className={styles.keyword}>AW109.</span></h3>
            <p>
              Nuestra experiencia se centra en los AW109 Echo, Grand y GrandNew,
              además de los motores PW206C y PW207C. Atendemos mantenimiento de
              helicópteros clase 2 y motores Pratt &amp; Whitney clase 3.
            </p>

            <dl className={styles.specs}>
              <div>
                <dt>Aeronaves</dt>
                <dd>AW109 Echo · Grand · GrandNew</dd>
              </div>
              <div>
                <dt>Motores</dt>
                <dd>PW206C · PW207C</dd>
              </div>
            </dl>

            <Link className={styles.textLink} href="/mantenimiento">
              Conoce el servicio de mantenimiento <span aria-hidden="true"><ArrowUpRightIcon /></span>
            </Link>
          </div>
        </div>

        <div className={styles.work}>
          <div className={styles.workCopy}>
            <h3>Atención en <span className={styles.keyword}>Bosque Real</span> o en la base de tu aeronave.</h3>
            <p>
              Coordinamos los servicios desde Helicopters Valley, en Bosque Real,
              y también podemos trabajar en la base de la aeronave. El alcance
              incluye mantenimiento, asistencia técnica y apoyo administrativo
              para operadores.
            </p>
            <Link className={styles.textLink} href="/contacto">
              Habla con nuestro equipo <span aria-hidden="true"><ArrowUpRightIcon /></span>
            </Link>
          </div>
          <figure className={styles.hangarPhoto}>
            <Image
              src="/skytech/feature-fleet-mro.webp"
              alt="Helicóptero en mantenimiento dentro de un hangar equipado"
              fill
              sizes="(max-width: 800px) 100vw, 58vw"
              className={styles.coverImage}
            />
          </figure>
        </div>

        <PrincipleCards title="Qué puedes esperar de nuestro equipo." items={PRINCIPLES} />

        <div className={styles.base}>
          <div className={styles.baseMap}>
            <iframe
              src="https://maps.google.com/maps?q=Helipuerto%20Helicopters%20Valley%20Bosque%20Real%20Huixquilucan&z=16&output=embed"
              title="Mapa de Google de Helicopters Valley en Bosque Real"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className={styles.baseCopy}>
            <h3>Helicopters <span>Valley</span></h3>
            <p className={styles.baseAddress}>Bosque Real · Huixquilucan, Estado de México</p>
            <Link href="/contacto" className={styles.baseLink}>
              Coordina una visita <span aria-hidden="true"><ArrowUpRightIcon /></span>
            </Link>
          </div>
        </div>

        <div className={styles.clients}>
          <div className={styles.clientsHeading}>
            <h3>Organizaciones que han trabajado con <span className={styles.keyword}>Sky Tech.</span></h3>
          </div>
          <LogoLoop items={CLIENTS} label="Organizaciones que han trabajado con Sky Tech" />
        </div>
      </div>
    </section>
  );
}
