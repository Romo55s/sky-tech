import type { ReactNode } from "react"
import Navigation17 from "@/components/blocks/navigation-17"
import Footer1 from "@/components/blocks/footer-1"
import styles from "./AviationInfoPage.module.css"

export function AviationPageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Navigation17 />
      <main className={styles.page} id="contenido">
        {children}
      </main>
      <Footer1 />
    </>
  )
}
