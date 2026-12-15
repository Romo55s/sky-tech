import { Inter, Space_Grotesk, Sora } from "next/font/google"
import "@workspace/ui/globals.css"
import "@/components/MagnetControls.css"
import "./sky.css"
import { MagnetControls } from "@/components/MagnetControls"
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
})
const display = Sora({
  subsets: ["latin"],
  variable: "--font-display-impact",
  weight: ["500", "600", "700", "800"],
  display: "swap",
})
const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
})
export const metadata = {
  title: "Mantenimiento AW109 y motores P&W | Sky Tech Helicopters",
  description:
    "Mantenimiento de helicópteros AW109, motores Pratt & Whitney y gestoría aeronáutica en México. Habla con un especialista de Sky Tech.",
}
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${space.variable} ${display.variable}`}
    >
      <body>
        <MagnetControls />
        {children}
      </body>
    </html>
  )
}
