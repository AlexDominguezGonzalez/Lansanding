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
  keywords: [
    "buscar músicos",
    "formar banda",
    "músicos Barcelona",
    "audiciones a ciegas",
    "matchmaking musical",
  ],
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
