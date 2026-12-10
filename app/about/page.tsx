import type { Metadata } from "next"

import { InfoPage } from "@/components/site/info-page"

const TITLE = "Sobre SyncPocket · Matchmaking musical para músicos locales"
const DESCRIPTION =
  "Qué es SyncPocket, por qué existe y en qué estado está: matchmaking musical para encontrar banda por cómo suenas en el área de Barcelona."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "SyncPocket",
    url: "/about",
    title: TITLE,
    description: DESCRIPTION,
  },
}

export default function AboutPage() {
  return (
    <InfoPage eyebrow="Sobre nosotros" title="Hacemos que la música vaya primero.">
      <p>
        <strong>SyncPocket</strong> es una plataforma de matchmaking musical pensada para
        músicos locales del área de Barcelona que buscan banda, completar formación o
        simplemente alguien con quien ensayar. La idea es sencilla: que te conozcan por cómo
        suenas, no por tu foto ni por tu número de seguidores.
      </p>
      <h2>Por qué existe</h2>
      <p>
        Al analizar foros, reseñas y grupos de músicos encontramos siempre los mismos frenos.
        En las apps tipo swipe se decide por la imagen y las demos apenas se escuchan; en los
        directorios clásicos abundan los perfiles inactivos y los muros de pago; y en los
        grupos de redes sociales los anuncios se pierden sin etiquetas técnicas. El resultado
        es el mismo: muchas conversaciones y pocos ensayos.
      </p>
      <h2>Cómo lo resolvemos</h2>
      <ul>
        <li>
          <strong>Audiciones a ciegas</strong>: el Feed muestra la demo, el instrumento, la
          distancia y los badges; la foto solo se revela con un Like mutuo.
        </li>
        <li>
          <strong>Chat anti-ghosting de 48 horas</strong>: tras el match, ambos tenéis que
          escribir antes de que acabe la cuenta atrás o la conversación se autodestruye.
        </li>
        <li>
          <strong>Perfil sonoro por badges</strong>: instrumento, géneros, nivel, equipo y
          disponibilidad con etiquetas cerradas que se pueden filtrar por distancia.
        </li>
      </ul>
      <h2>Estado del proyecto</h2>
      <p>
        SyncPocket es un proyecto académico en desarrollo. Esta web es su presentación
        pública: explica el producto y su propuesta de valor mientras se construye la
        aplicación. Las funciones para locales de ensayo y estudios y el filtro de afinidad
        técnica por IA están previstos para una segunda versión.
      </p>
      <p>
        ¿Quieres saber más o proponer algo? Escríbenos desde la página de{" "}
        <a href="/contact">contacto</a> o consulta nuestra <a href="/privacy">política de
        privacidad</a>.
      </p>
    </InfoPage>
  )
}
