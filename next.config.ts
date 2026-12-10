import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // Tailwind genera poco CSS: inlinearlo evita la petición que bloquea el render (mejor FCP/LCP)
    inlineCss: true,
  },
}

export default nextConfig
