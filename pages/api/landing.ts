import type { NextApiRequest, NextApiResponse } from "next"
import { gzipSync } from "node:zlib"

import { LANDING_HTML } from "@/lib/landing-html.generated"

// "/" (rewrite en next.config.ts) sirve la landing como HTML autónomo comprimido con
// gzip por nosotros. Vercel no vuelve a comprimir (con brotli) una respuesta que ya trae
// Content-Encoding, y Pingdom solo reconoce gzip/deflate. Ver scripts/standalone-landing.mjs.
// Es una API route del Pages Router porque los route handlers del App Router descartan
// la cabecera Content-Encoding; aquí escribimos directamente en la respuesta de Node.
const GZIPPED = gzipSync(LANDING_HTML, { level: 9 })

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Content-Type", "text/html; charset=utf-8")
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=31536000, stale-while-revalidate")
  // Accept: la misma URL responde Markdown a los agentes (ver next.config.ts)
  res.setHeader("Vary", "Accept, Accept-Encoding")

  if (!/\bgzip\b/.test(req.headers["accept-encoding"] ?? "")) {
    res.end(LANDING_HTML)
    return
  }
  res.setHeader("Content-Encoding", "gzip")
  res.end(GZIPPED)
}
