import type { Metadata, Viewport } from "next"

import "./globals.css"
import { THEME_SCRIPT } from "@/components/landing/landing-script"

export const metadata: Metadata = {
  metadataBase: new URL("https://lansanding.vercel.app"),
  alternates: { canonical: "/" },
  title: "SyncPocket · Deja que tu música hable por ti",
  description:
    "Matchmaking musical para músicos locales: audiciones a ciegas, perfiles sonoros por badges y chats anti-ghosting de 48 horas.",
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
