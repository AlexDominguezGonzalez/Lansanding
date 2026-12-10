import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // La compresión la hace el CDN (Vercel); "/" ya sale en gzip desde pages/api/landing.ts
  compress: false,
  async rewrites() {
    // Agentes de IA: "Accept: text/markdown" recibe Markdown (pages/api/markdown.ts). Al
    // separarlo en el enrutado, la caché del CDN guarda cada variante en su propio destino.
    const wantsMarkdown = [{ type: "header" as const, key: "accept", value: ".*text/markdown.*" }]
    return {
      beforeFiles: [
        { source: "/", has: wantsMarkdown, destination: "/api/markdown?doc=home" },
        // La portada es el HTML autónomo en gzip (ver pages/api/landing.ts)
        { source: "/", destination: "/api/landing" },
      ],
      afterFiles: [],
      // Solo se aplica si ninguna ruta coincide: el 404 en Markdown para agentes
      fallback: [{ source: "/:path*", has: wantsMarkdown, destination: "/api/markdown?doc=404" }],
    }
  },
  experimental: {
    // Tailwind genera poco CSS: inlinearlo evita la petición que bloquea el render (mejor FCP/LCP)
    inlineCss: true,
    // Pingdom/YSlow penaliza cada JS por encima de 3: fusionamos todo en el mínimo de chunks
    turbopackChunking: {
      minChunkSize: 10_000_000,
      maxChunkCountPerGroup: 1,
      maxMergeChunkSize: 10_000_000,
    },
  },
}

export default nextConfig
