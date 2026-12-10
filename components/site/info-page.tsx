import { Logo } from "@/components/landing/logo"

const LINKS = [
  { href: "/about", label: "Sobre SyncPocket" },
  { href: "/contact", label: "Contacto" },
  { href: "/privacy", label: "Privacidad" },
]

// Plantilla de las páginas institucionales (about, contact, privacy): misma identidad que
// la home, con cabecera para volver a la portada y enlaces cruzados en el pie.
export function InfoPage({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string
  title: string
  updated?: string
  children: React.ReactNode
}) {
  return (
    <div className="min-h-svh">
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo href="/" />
          <a
            href="/#empezar"
            className="inline-flex h-9 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/80"
          >
            Crear cuenta
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl">{title}</h1>
        {updated && (
          <p className="mt-3 font-mono text-xs text-muted-foreground">
            Última actualización: {updated}
          </p>
        )}
        <div className="mt-10 space-y-5 leading-relaxed text-muted-foreground [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-foreground [&_ul]:space-y-2">
          {children}
        </div>
      </main>
      <footer className="border-t text-sm text-muted-foreground">
        <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-mono text-xs">© 2026 SyncPocket · Proyecto académico</p>
          <nav aria-label="Páginas del proyecto" className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="/" className="hover:text-foreground">
              Portada
            </a>
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-foreground">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  )
}
