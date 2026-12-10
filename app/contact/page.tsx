import type { Metadata } from "next"

import { InfoPage } from "@/components/site/info-page"
import { REPO } from "@/lib/agent-content"

const TITLE = "Contacto · SyncPocket"
const DESCRIPTION =
  "Cómo contactar con el equipo de SyncPocket para dudas, sugerencias, errores de la web o propuestas de locales de ensayo."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "SyncPocket",
    url: "/contact",
    title: TITLE,
    description: DESCRIPTION,
  },
}

export default function ContactPage() {
  return (
    <InfoPage eyebrow="Contacto" title="Hablemos de música.">
      <p>
        SyncPocket es un proyecto en desarrollo y todavía no tiene atención al cliente ni
        teléfono. El canal oficial de contacto es el repositorio público del proyecto en
        GitHub, donde cualquier persona puede abrir una consulta y ver las respuestas.
      </p>
      <h2>Cómo escribirnos</h2>
      <ul>
        <li>
          <strong>Dudas y sugerencias</strong>: abre una incidencia en{" "}
          <a href={`${REPO}/issues`} rel="noopener">
            github.com/AlexDominguezGonzalez/Lansanding/issues
          </a>{" "}
          y cuéntanos qué necesitas.
        </li>
        <li>
          <strong>Errores en la web</strong>: indica la página, el dispositivo y el navegador
          que usabas, y si puedes, adjunta una captura.
        </li>
        <li>
          <strong>Locales de ensayo y estudios</strong>: si te interesa aparecer como
          “Espacio recomendado” cuando lancemos la versión 2, abre una incidencia con el nombre
          del local y la zona.
        </li>
      </ul>
      <h2>Antes de escribir</h2>
      <p>
        No compartas datos personales sensibles en las incidencias: son públicas. Para saber
        qué datos tratamos y cómo, consulta la <a href="/privacy">política de privacidad</a>.
        Si quieres conocer mejor el proyecto, empieza por la página{" "}
        <a href="/about">sobre SyncPocket</a> o vuelve a la <a href="/">portada</a>.
      </p>
      <p>
        Ámbito de actividad: <strong>área de Barcelona</strong>. Idioma de atención:
        castellano.
      </p>
    </InfoPage>
  )
}
