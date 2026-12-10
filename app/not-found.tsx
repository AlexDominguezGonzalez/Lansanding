import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Página no encontrada · SyncPocket",
  robots: { index: false },
}

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-svh max-w-xl flex-col items-start justify-center gap-5 px-4 sm:px-6">
      <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">Error 404</p>
      <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
        Esta pista no existe.
      </h1>
      <p className="text-lg leading-relaxed text-muted-foreground">
        La página que buscas se ha movido o nunca llegó a grabarse. Vuelve a la portada para
        descubrir cómo SyncPocket conecta músicos por cómo suenan.
      </p>
      <nav aria-label="Enlaces de recuperación" className="flex flex-wrap gap-3">
        <a
          href="/"
          className="inline-flex h-12 items-center rounded-2xl bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/80"
        >
          Volver a la portada
        </a>
        <a
          href="/#como-funciona"
          className="inline-flex h-12 items-center rounded-2xl border px-6 hover:bg-muted"
        >
          Cómo funciona
        </a>
      </nav>
    </main>
  )
}
