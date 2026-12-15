import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./cta-about.module.css";

export default function CTA13() {
  return (
    <section className={styles.section} aria-labelledby="about-contact-title">
      <div className={styles.panel}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Siguiente paso</p>
          <h2 id="about-contact-title">Hablemos de lo que necesita tu operación.</h2>
          <p>
            Cuéntanos sobre tu aeronave, el mantenimiento que buscas o el proyecto
            de helipuerto que tienes en marcha. Te orientamos sobre cómo avanzar.
          </p>
          <Link href="/contacto" className={styles.button}>
            Contactar a Sky Tech <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <span className={styles.location}>Helicopters Valley · Bosque Real, Huixquilucan</span>
        </div>
        <figure className={styles.photo}>
          <Image
            src="/skytech/confidence-aw109-flight.webp"
            alt="Helicóptero de la familia AW109 en vuelo"
            fill
            sizes="(max-width: 760px) 100vw, 48vw"
            className={styles.image}
          />
          <figcaption>Leonardo AW109</figcaption>
        </figure>
      </div>
    </section>
  );
}
