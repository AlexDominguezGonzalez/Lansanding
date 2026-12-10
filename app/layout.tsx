import type { Metadata, Viewport } from "next"

import "./globals.css"
import { THEME_SCRIPT } from "@/components/landing/landing-script"

const TITLE = "SyncPocket · Deja que tu música hable por ti"
const DESCRIPTION =
  "Matchmaking musical para músicos locales: audiciones a ciegas, perfiles sonoros por badges y chats anti-ghosting de 48 horas."

export const metadata: Metadata = {
  metadataBase: new URL("https://lansanding.vercel.app"),
  alternates: { canonical: "/" },
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "SyncPocket",
  // Ora (Is Agentic) busca la marca junto a estos términos: deben aparecer en la página
  keywords: ["matchmaking musical", "audiciones a ciegas", "buscar banda", "músicos locales"],
  category: "music",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/",
    siteName: "SyncPocket",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
}

export const viewport: Viewport = {
  themeColor: "#0A0A0C",
  colorScheme: "dark light",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className="dark antialiased font-sans"
      style={{ colorScheme: "dark" }}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        {children}
      </body>
    </html>
  )
}
