# SyncPocket · Landing

Home pública de **SyncPocket**, matchmaking musical para músicos locales: audiciones a
ciegas, perfiles sonoros por badges y chats anti-ghosting de 48 horas.

Producción: https://lansanding.vercel.app

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000/landing
npm run build   # genera el HTML autónomo de "/" y compila
```

## Cómo está montado

- `app/landing/page.tsx`: la home (Server Components, sin JS de React en el cliente).
  La interactividad está en scripts inline (`components/landing/landing-script.ts`).
- `/` se reescribe a `pages/api/landing.ts`, que sirve el prerender de `/landing` como un
  único HTML con CSS y JS inline, ya comprimido con gzip (lo genera
  `scripts/standalone-landing.mjs` durante el build). Así Pingdom ve una sola petición
  comprimida.
- SEO y agentes de IA: metadatos y Open Graph en `app/layout.tsx`, imagen en
  `app/opengraph-image.tsx`, JSON-LD (schema.org) en la propia página, `app/sitemap.ts`,
  `app/robots.txt`, `public/llms.txt` y una 404 útil en `app/not-found.tsx`.
