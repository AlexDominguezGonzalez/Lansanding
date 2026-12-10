// Genera el HTML autónomo de la landing a partir del prerender de /landing.
//
// Por qué: Vercel sirve HTML y JS con brotli, y Pingdom (regla YSlow "Compress
// components with gzip") solo cuenta gzip/deflate como compresión. La ruta "/"
// (pages/api/landing.ts) devuelve este HTML ya comprimido con gzip, y como lleva CSS y JS
// inline, no hay más componentes que Pingdom pueda penalizar.
//
// Uso: `node scripts/standalone-landing.mjs init` crea un marcador si no existe
// (para el primer `next build`); sin argumentos, extrae el HTML del build.
import { spawn } from "node:child_process"
import fs from "node:fs"

const OUT = "lib/landing-html.generated.ts"

if (process.argv[2] === "init") {
  if (!fs.existsSync(OUT)) fs.writeFileSync(OUT, 'export const LANDING_HTML = ""\n')
  process.exit(0)
}

// El prerender no está en la misma ruta en todos los entornos (en Vercel no existe
// .next/server/app/landing.html), así que se pide /landing a un `next start` temporal.
async function renderLanding() {
  const port = 40000 + Math.floor(Math.random() * 20000)
  const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], {
    stdio: "inherit",
  })
  try {
    for (let i = 0; i < 120; i++) {
      try {
        const res = await fetch(`http://127.0.0.1:${port}/landing`)
        if (res.ok) return await res.text()
        throw new Error(`/landing respondió ${res.status}`)
      } catch (error) {
        if (error instanceof Error && error.message.startsWith("/landing")) throw error
        await new Promise((r) => setTimeout(r, 500))
      }
    }
    throw new Error("next start no respondió a tiempo")
  } finally {
    server.kill()
  }
}

let html = await renderLanding()

// Fuera el runtime de Next: chunks externos, sus preloads y el payload RSC inline.
// Se conservan nuestros scripts inline y el JSON-LD.
// La página no tiene componentes de cliente; su interactividad va en scripts propios.
html = html
  .replace(/<script[^>]*\ssrc="[^"]*"[^>]*><\/script>/g, "")
  .replace(/<link rel="preload" as="script"[^>]*\/>/g, "")
  .replace(/<link rel="preconnect" href="\/"[^>]*\/>/g, "")
  .replace(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g, (tag, attrs = "", body) =>
    body.startsWith("(function(){") || attrs.includes("application/ld+json") ? tag : ""
  )
  .replace(/<!--\/?\$\??-->/g, "")
  .replace(/ data-precedence="next" data-href="[^"]*"/g, "")

if (/__next_f|_next\/static/.test(html)) {
  throw new Error("Quedan restos del runtime de Next en el HTML autónomo")
}

fs.writeFileSync(OUT, `export const LANDING_HTML = ${JSON.stringify(html)}\n`)
console.log(`${OUT}: ${html.length} bytes`)
