import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // La compresión la hace el CDN (Vercel); "/" ya sale en gzip desde pages/api/landing.ts
  compress: false,
  async rewrites() {
    return {
      // La portada es el HTML autónomo en gzip (ver pages/api/landing.ts)
      beforeFiles: [{ source: "/", destination: "/api/landing" }],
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
