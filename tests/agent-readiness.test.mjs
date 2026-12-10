// Comprueba los endpoints públicos y archivos para agentes de IA contra un servidor en marcha.
// Uso: `npm run build && npm start` y, en otra terminal, `npm test`
// (o BASE_URL=https://lansanding.vercel.app npm test para producción).
import assert from "node:assert/strict"
import { test } from "node:test"

const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "")

const get = (path, accept) => fetch(BASE + path, { headers: accept ? { Accept: accept } : {} })

const varyIncludes = (res, name) =>
  (res.headers.get("vary") ?? "")
    .toLowerCase()
    .split(/\s*,\s*/)
    .includes(name.toLowerCase())

const visibleText = (html) =>
  (html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()

test("la portada responde Markdown con Accept: text/markdown", async () => {
  const res = await get("/", "text/markdown")
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type"), /^text\/markdown/)
  assert.ok(varyIncludes(res, "Accept"), "Vary debe incluir Accept")
  const body = await res.text()
  assert.match(body, /^# SyncPocket/)
  assert.match(body, /## Funcionalidades/)
})

test("la portada sigue respondiendo HTML a navegadores", async () => {
  const res = await get("/", "text/html,application/xhtml+xml,*/*;q=0.8")
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type"), /^text\/html/)
  assert.ok(varyIncludes(res, "Accept"), "Vary debe incluir Accept")
  const html = await res.text()
  assert.match(html, /<h1[\s>]/)
  assert.match(html, /application\/ld\+json/)
})

test("las rutas inexistentes devuelven 404 en Markdown para agentes", async () => {
  const res = await get("/__ruta-que-no-existe", "text/markdown")
  assert.equal(res.status, 404)
  assert.match(res.headers.get("content-type"), /^text\/markdown/)
  const body = await res.text()
  assert.ok(body.length >= 20)
  assert.match(body, /\/llms\.txt\)/)
  assert.match(body, /\/sitemap\.xml\)/)
})

test("las rutas inexistentes devuelven 404 en HTML para navegadores", async () => {
  const res = await get("/__ruta-que-no-existe", "text/html")
  assert.equal(res.status, 404)
  assert.match(res.headers.get("content-type"), /^text\/html/)
  assert.match(await res.text(), /Volver a la portada/)
})

test("llms.txt sigue el formato y explica cuándo usar SyncPocket", async () => {
  const res = await get("/llms.txt")
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type"), /^text\/plain/)
  const body = await res.text()
  assert.match(body, /^# SyncPocket\n\n> /)
  assert.match(body, /\n## When to use\n\n- \[[^\]]+\]\(https:\/\/[^)]+\): /)
  assert.match(body, /\n## Docs\n/)
})

for (const path of ["/about", "/contact", "/privacy"]) {
  test(`${path} existe con al menos 500 caracteres de contenido`, async () => {
    const res = await get(path, "text/html")
    assert.equal(res.status, 200)
    const html = await res.text()
    assert.match(html, new RegExp(`<link rel="canonical" href="https://lansanding\\.vercel\\.app${path}"`))
    assert.ok(visibleText(html).length >= 500, `${path} tiene poco contenido`)
  })
}

test("sitemap.xml lista la portada y las páginas institucionales", async () => {
  const res = await get("/sitemap.xml")
  assert.equal(res.status, 200)
  const xml = await res.text()
  for (const path of ["", "/about", "/contact", "/privacy"]) {
    assert.match(xml, new RegExp(`<loc>https://lansanding\\.vercel\\.app${path}</loc>`))
  }
})

test("robots.txt permite el rastreo y enlaza el sitemap", async () => {
  const body = await (await get("/robots.txt")).text()
  assert.match(body, /Allow: \//)
  assert.match(body, /Sitemap: https:\/\/lansanding\.vercel\.app\/sitemap\.xml/)
})
