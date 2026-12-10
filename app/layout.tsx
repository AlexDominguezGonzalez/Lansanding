import type { Metadata, Viewport } from "next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

export const metadata: Metadata = {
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
      className="antialiased font-sans"
    >
      <body>
        <ThemeProvider defaultTheme="dark">{children}</ThemeProvider>
      </body>
    </html>
  )
}
