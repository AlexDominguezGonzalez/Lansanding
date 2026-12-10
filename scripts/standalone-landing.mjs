// Genera el HTML autónomo de la landing a partir del prerender de /landing.
//
// Por qué: Vercel sirve HTML y JS con brotli, y Pingdom (regla YSlow "Compress
// components with gzip") solo cuenta gzip/deflate como compresión. La ruta "/"
// (app/route.ts) devuelve este HTML ya comprimido con gzip, y como lleva CSS y JS
// inline, no hay más componentes que Pingdom pueda penalizar.
//
// Uso: `node scripts/standalone-landing.mjs init` crea un marcador si no existe
// (para el primer `next build`); sin argumentos, extrae el HTML del build.
import fs from "node:fs"

const OUT = "lib/landing-html.generated.ts"

if (process.argv[2] === "init") {
  if (!fs.existsSync(OUT)) fs.writeFileSync(OUT, 'export const LANDING_HTML = ""\n')
  process.exit(0)
}

let html = fs.readFileSync(".next/server/app/landing.html", "utf8")

// Fuera el runtime de Next: chunks externos, sus preloads y el payload RSC inline.
// La página no tiene componentes de cliente; su interactividad va en scripts propios.
html = html
  .replace(/<script[^>]*\ssrc="[^"]*"[^>]*><\/script>/g, "")
  .replace(/<link rel="preload" as="script"[^>]*\/>/g, "")
  .replace(/<link rel="preconnect" href="\/"[^>]*\/>/g, "")
  .replace(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g, (tag, body) =>
    body.startsWith("(function(){") ? tag : ""
  )
  .replace(/<!--\/?\$\??-->/g, "")
  .replace(/ data-precedence="next" data-href="[^"]*"/g, "")

if (/__next_f|_next\/static/.test(html)) {
  throw new Error("Quedan restos del runtime de Next en el HTML autónomo")
}

fs.writeFileSync(OUT, `export const LANDING_HTML = ${JSON.stringify(html)}\n`)
console.log(`${OUT}: ${html.length} bytes`)
