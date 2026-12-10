import type { Metadata } from "next"

import { InfoPage } from "@/components/site/info-page"

const TITLE = "Política de privacidad · SyncPocket"
const DESCRIPTION =
  "Qué datos trata la web de SyncPocket: sin formularios, sin cookies ni analítica de terceros. Solo registros técnicos del alojamiento y la preferencia de tema en tu navegador."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "SyncPocket",
    url: "/privacy",
    title: TITLE,
    description: DESCRIPTION,
  },
}

export default function PrivacyPage() {
  return (
    <InfoPage eyebrow="Privacidad" title="Política de privacidad" updated="10 de diciembre de 2026">
      <p>
        Esta política explica qué datos trata la web pública de SyncPocket
        (lansanding.vercel.app). La aplicación todavía no está abierta al registro, así que
        esta web es informativa y recoge el mínimo imprescindible.
      </p>
      <h2>Qué datos tratamos</h2>
      <ul>
        <li>
          <strong>Sin formularios ni cuentas</strong>: la web no tiene formularios, no permite
          crear cuentas y no pide nombre, correo ni teléfono.
        </li>
        <li>
          <strong>Sin cookies ni analítica</strong>: no usamos cookies, píxeles de seguimiento
          ni servicios de analítica o publicidad de terceros.
        </li>
        <li>
          <strong>Preferencia de tema</strong>: si cambias entre tema claro y oscuro (tecla D),
          tu elección se guarda en el almacenamiento local de tu navegador con la clave{" "}
          <code>theme</code>. No sale de tu dispositivo y puedes borrarla limpiando los datos
          del sitio.
        </li>
        <li>
          <strong>Registros técnicos</strong>: la web está alojada en Vercel, que procesa
          datos técnicos de cada visita (como la dirección IP, el navegador y la página
          solicitada) para servir el contenido, prevenir abusos y mantener la seguridad.
        </li>
      </ul>
      <h2>Cuando se abra la aplicación</h2>
      <p>
        La futura aplicación tratará los datos de perfil que tú decidas subir: demos de audio,
        badges, zona aproximada y una foto que permanecerá cifrada y oculta hasta que haya un
        match mutuo. Antes del lanzamiento esta política se actualizará con la base legal, los
        plazos de conservación y los encargados del tratamiento.
      </p>
      <h2>Tus derechos</h2>
      <p>
        De acuerdo con el Reglamento General de Protección de Datos (RGPD), puedes solicitar
        el acceso, la rectificación o la supresión de tus datos, así como oponerte a su
        tratamiento. Para cualquier consulta sobre privacidad, usa los canales de la página de{" "}
        <a href="/contact">contacto</a>.
      </p>
    </InfoPage>
  )
}
