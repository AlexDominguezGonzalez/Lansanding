import type { NextApiRequest, NextApiResponse } from "next"

import { LANDING_MARKDOWN, NOT_FOUND_MARKDOWN } from "@/lib/agent-content"

// Negociación de contenido para agentes (https://acceptmarkdown.com): next.config.ts
// reescribe aquí las peticiones con "Accept: text/markdown". "?doc=home" es la portada y
// "?doc=404" cualquier ruta inexistente, que conserva el estado 404.
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const notFound = req.query.doc !== "home"
  res.statusCode = notFound ? 404 : 200
  res.setHeader("Content-Type", "text/markdown; charset=utf-8")
  res.setHeader("Vary", "Accept, Accept-Encoding")
  res.setHeader(
    "Cache-Control",
    notFound ? "public, max-age=0, must-revalidate" : "public, max-age=0, s-maxage=31536000, stale-while-revalidate"
  )
  res.end(notFound ? NOT_FOUND_MARKDOWN : LANDING_MARKDOWN)
}
