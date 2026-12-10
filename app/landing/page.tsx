import {
  ArrowRight,
  AudioLines,
  BadgeCheck,
  Check,
  EyeOff,
  Ghost,
  Headphones,
  Lock,
  MapPin,
  Menu,
  Minus,
  SlidersHorizontal,
  Sparkles,
  Store,
  Timer,
  Upload,
  UserPlus,
  X,
} from "@/components/landing/icons"

import { cn } from "@/lib/utils"
import { AuditionCard } from "@/components/landing/audition-card"
import { CountdownDemo } from "@/components/landing/countdown-demo"
import { LANDING_SCRIPT } from "@/components/landing/landing-script"
import { Logo } from "@/components/landing/logo"
import { REPO, SITE } from "@/lib/agent-content"
import { Waveform } from "@/components/landing/waveform"

const NAV = [
  { href: "#funcionalidades", label: "Funcionalidades" },
  { href: "#beneficios", label: "Beneficios" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#chat-48h", label: "Chat 48h" },
  { href: "#perfil-sonoro", label: "Perfil sonoro" },
  { href: "#comparativa", label: "Comparativa" },
]

export default function Page() {
  return (
    <div className="relative min-h-svh overflow-x-clip">
      <Header />
      <main>
        <Hero />
        <Pains />
        <Features />
        <Benefits />
        <HowItWorks />
        <Chat48 />
        <SoundProfile />
        <Comparison />
        <Venues />
        <FinalCta />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\u003c") }}
      />
      <script dangerouslySetInnerHTML={{ __html: LANDING_SCRIPT }} />
    </div>
  )
}

/* ------------------------------------------------------------------ */

// Clases de botón para enlaces. No reutilizamos buttonVariants de components/ui/button
// porque ese módulo importa @base-ui/react y lo metería en el bundle del cliente.
const LINK_BUTTON = {
  default: "bg-primary text-primary-foreground hover:bg-primary/80",
  outline: "border-border bg-transparent hover:bg-muted",
  ghost: "hover:bg-muted",
}

function linkButton(variant: keyof typeof LINK_BUTTON = "default") {
  return cn(
    "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-2xl border border-transparent text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring/30 [&_svg]:shrink-0",
    LINK_BUTTON[variant]
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />
        <nav
          aria-label="Principal"
          className="hidden items-center gap-6 text-sm text-muted-foreground lg:flex"
        >
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="transition hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="#empezar"
            className={cn(linkButton("ghost"), "hidden h-9 rounded-xl px-3 sm:inline-flex")}
          >
            Iniciar sesión
          </a>
          <a
            href="#empezar"
            className={cn(linkButton(), "h-9 rounded-xl px-4 font-semibold")}
          >
            Crear cuenta
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}

// Menú móvil sin React en el cliente: <details> abre y cierra de forma nativa (teclado y
// lector de pantalla incluidos). El script de la landing solo lo cierra al elegir un enlace.
function MobileMenu() {
  return (
    <details data-menu className="group lg:hidden">
      <summary className="grid size-9 cursor-pointer list-none place-items-center rounded-xl border hover:bg-muted [&::-webkit-details-marker]:hidden">
        <Menu className="size-4.5 group-open:hidden" />
        <X className="hidden size-4.5 group-open:block" />
        <span className="sr-only">Menú de navegación</span>
      </summary>
      <nav
        aria-label="Principal móvil"
        className="absolute inset-x-0 top-full border-b bg-background px-4 pb-4 shadow-lg sm:px-6"
      >
        <ul className="mx-auto grid max-w-6xl gap-1 pt-2">
          {NAV.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className="flex h-12 items-center rounded-xl px-3 text-base hover:bg-muted"
              >
                {n.label}
              </a>
            </li>
          ))}
          <li className="sm:hidden">
            <a
              href="#empezar"
              className="flex h-12 items-center rounded-xl px-3 text-base text-muted-foreground hover:bg-muted"
            >
              Iniciar sesión
            </a>
          </li>
        </ul>
      </nav>
    </details>
  )
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">{children}</p>
  )
}

function SectionTitle({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow: string
  title: React.ReactNode
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {children && (
        <p className="mt-4 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          {children}
        </p>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative">
      <div aria-hidden className="scope-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-16 pb-20 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pt-24 lg:pb-28">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="size-1.5 animate-pulse rounded-full bg-primary" />
            Matchmaking musical · Área de Barcelona
          </p>
          <h1 className="mt-6 text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Deja que tu música{" "}
            <span className="text-primary">hable por ti.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            SyncPocket conecta a músicos locales por cómo suenan, no por su foto ni por sus
            seguidores. Escucha demos a ciegas, haz match por afinidad musical y cierra el
            ensayo antes de que el chat se autodestruya en 48 horas.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#empezar"
              className={cn(linkButton(), "h-12 rounded-2xl px-6 text-base font-semibold")}
            >
              Crear mi perfil sonoro
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#como-funciona"
              className={cn(linkButton("outline"), "h-12 rounded-2xl px-6 text-base")}
            >
              Cómo funciona
            </a>
          </div>
          <ul className="mt-10 grid gap-3 text-sm sm:grid-cols-3">
            {[
              { icon: Headphones, t: "Audiciones a ciegas" },
              { icon: EyeOff, t: "Foto solo tras match" },
              { icon: Timer, t: "Chat de 48 h" },
            ].map(({ icon: Icon, t }) => (
              <li key={t} className="flex items-center gap-2 text-muted-foreground">
                <Icon className="size-4 text-primary" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <AuditionCard />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

function Pains() {
  const pains = [
    {
      icon: EyeOff,
      title: "El síndrome visual",
      text: "En las apps tipo swipe se desliza por la foto. Las demos apenas reciben reproducciones reales y músicos con nivel nunca llegan a ser escuchados.",
    },
    {
      icon: Ghost,
      title: "El efecto cementerio",
      text: "Perfiles inactivos desde hace meses, muros de pago para responder un mensaje y conversaciones que se enfrían hasta que el ensayo nunca llega.",
    },
    {
      icon: SlidersHorizontal,
      title: "El caos de los grupos",
      text: "Posts desordenados, spam de anuncios y cero etiquetas técnicas: cuesta horas saber si alguien tiene el estilo, el nivel o el equipo que buscas.",
    },
  ]

  return (
    <section className="defer-render border-y bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionTitle eyebrow="El problema" title="Buscar banda no debería ser un casting de fotos.">
          Lo hemos visto en foros, reseñas y grupos de músicos: el postureo y el ghosting
          son los dos grandes frenos para pasar del chat al local de ensayo.
        </SectionTitle>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {pains.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border bg-background p-6">
              <div className="grid size-10 place-items-center rounded-xl bg-alert/10 text-alert">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

function Features() {
  const features = [
    {
      n: "01",
      icon: Headphones,
      title: "Feed de Audiciones a Ciegas",
      text: "Tarjetas anónimas con la demo, el instrumento, la distancia y sus badges. Play, pausa, avance sobre la onda y cambio entre Demo 1 y Demo 2. Decides con Like o Descarte solo por cómo suena.",
      result: "Match 100 % por afinidad musical. La foto se revela solo con Like mutuo.",
    },
    {
      n: "02",
      icon: Timer,
      title: "Chat Anti-Ghosting de 48 h",
      text: "Sala privada con cuenta atrás visible desde 48:00:00 y avisos a las 12 h y a las 2 h. Reescucha las demos del contacto sin salir de la conversación.",
      result: "Si ambos escribís a tiempo, el chat se vuelve permanente. Si no, se autodestruye.",
    },
    {
      n: "03",
      icon: BadgeCheck,
      title: "Perfil Sonoro por Badges",
      text: "Etiquetas técnicas cerradas —instrumento, géneros, nivel, disponibilidad y equipo— y hasta 2 demos en MP3/WAV. Filtra por estilo, badges y radio en km.",
      result: "Solo ves músicos compatibles con tu nivel, tu estilo y tu zona.",
    },
  ]

  return (
    <section
      id="funcionalidades"
      className="defer-render mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-6"
    >
      <SectionTitle eyebrow="La solución" title={<>Tres piezas. <span className="text-primary">Cero postureo.</span></>}>
        El sonido va primero. Todo lo demás está diseñado para que la conexión acabe en un
        ensayo real.
      </SectionTitle>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {features.map(({ n, icon: Icon, title, text, result }) => (
          <article
            key={n}
            className="group relative flex flex-col overflow-hidden rounded-3xl border bg-card p-6 transition hover:border-primary/40"
          >
            <div className="flex items-center justify-between">
              <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </div>
              <span className="font-mono text-sm text-muted-foreground">{n}</span>
            </div>
            <h3 className="mt-6 text-xl font-semibold tracking-tight">{title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
            <p className="mt-6 flex gap-2 border-t border-dashed pt-4 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" />
              {result}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

function Benefits() {
  const benefits = [
    {
      icon: Headphones,
      title: "Te eligen por cómo suenas",
      text: "Tu demo es lo primero que se escucha. Sin fotos ni seguidores de por medio, el nivel y el estilo pesan más que la imagen.",
    },
    {
      icon: Timer,
      title: "Menos chats muertos, más ensayos",
      text: "La cuenta atrás de 48 horas obliga a responder: las conversaciones o avanzan hacia un ensayo o desaparecen de tu bandeja.",
    },
    {
      icon: SlidersHorizontal,
      title: "Ahorras horas de búsqueda",
      text: "Los badges filtran por instrumento, género, nivel, equipo y distancia. Solo ves perfiles que encajan con lo que buscas.",
    },
    {
      icon: Lock,
      title: "Tu privacidad, protegida",
      text: "Muro cerrado y foto cifrada hasta el match mutuo: tus demos solo las escuchan músicos registrados de tu zona.",
    },
    {
      icon: MapPin,
      title: "Músicos de tu zona",
      text: "Radio configurable de 5 a 100 km para que quedar a ensayar sea realista, no una promesa a 300 km.",
    },
    {
      icon: BadgeCheck,
      title: "Gratis para empezar",
      text: "Crear tu perfil sonoro, audicionar y escribir el primer mensaje no cuesta nada. Sin muros de pago para responder.",
    },
  ]

  return (
    <section id="beneficios" className="defer-render scroll-mt-20 border-y bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionTitle eyebrow="Beneficios" title="Lo que ganas tocando con SyncPocket.">
          Pensado para músicos que quieren pasar del anuncio al local de ensayo sin perder
          semanas en el camino.
        </SectionTitle>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-3xl border bg-background p-6">
              <div className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

function HowItWorks() {
  const steps = [
    {
      icon: UserPlus,
      title: "Entra tras el muro",
      text: "Sin escaparate público: tus demos solo las escuchan músicos registrados.",
    },
    {
      icon: Upload,
      title: "Sube tu sonido",
      text: "Onboarding obligatorio: al menos 1 demo de 15–60 s, tus badges y tu foto oculta.",
    },
    {
      icon: Headphones,
      title: "Audiciona a ciegas",
      text: "Escucha músicos de tu zona con filtros técnicos y decide solo por el audio.",
    },
    {
      icon: Timer,
      title: "Match y 48 horas",
      text: "Se revelan las fotos y empieza el reloj. Escribid ambos y el chat es vuestro.",
    },
  ]

  return (
    <section id="como-funciona" className="defer-render scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionTitle eyebrow="Cómo funciona" title="Del primer compás al primer ensayo." />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="relative rounded-3xl border bg-card p-6">
              <span className="font-mono text-xs text-primary">PASO {i + 1}</span>
              <Icon className="mt-4 size-6" />
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

function Chat48() {
  const rules = [
    {
      dot: "bg-primary",
      title: "Más de 12 h",
      text: "Reloj en verde. Tiempo de sobra para comentar qué te gustó de su demo.",
    },
    {
      dot: "bg-warn",
      title: "Entre 12 h y 2 h",
      text: "Aviso preventivo en ámbar dentro del chat y notificación.",
    },
    {
      dot: "bg-alert",
      title: "Menos de 2 h",
      text: "Rojo parpadeante. El chat sube al primer puesto de tu bandeja.",
    },
  ]

  return (
    <section id="chat-48h" className="defer-render scroll-mt-20 border-y bg-card/40">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-24 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionTitle eyebrow="La bomba de 48 horas" title="Si os interesa, escribíos. Si no, se borra.">
            El reloj solo se desactiva con interacción real en los dos sentidos: ambos debéis
            enviar al menos un mensaje antes de llegar a 00:00:00.
          </SectionTitle>
          <ul className="mt-8 space-y-4">
            {rules.map((r) => (
              <li key={r.title} className="flex gap-4">
                <span className={cn("mt-1.5 size-2.5 shrink-0 rounded-full", r.dot)} />
                <div>
                  <p className="font-mono text-sm font-semibold">{r.title}</p>
                  <p className="text-sm text-muted-foreground">{r.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl border bg-background p-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              <strong className="text-foreground">¿Expiró?</strong> Enfriamiento de 30 días y
              podréis volver a cruzaros en el Feed: una mala semana no se castiga de por vida.
              Deshacer match o bloquear, en cambio, es definitivo.
            </p>
          </div>
        </div>
        <CountdownDemo />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

const BADGE_GROUPS = [
  { label: "Instrumento", items: ["Bajo", "Batería", "Guitarra", "Voz", "Teclado"] },
  { label: "Géneros", items: ["Funk", "Rock alternativo", "Metal", "Indie", "Jazz"] },
  { label: "Nivel", items: ["Principiante", "Intermedio", "Avanzado", "Profesional"] },
  {
    label: "Equipo y disponibilidad",
    items: ["Equipo propio", "Doble pedal", "Slap", "Composición propia", "Fines de semana"],
  },
]

function SoundProfile() {
  return (
    <section id="perfil-sonoro" className="defer-render scroll-mt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionTitle eyebrow="Perfil sonoro normalizado" title="Tu ficha técnica habla el mismo idioma que la de todos.">
            Nada de biografías eternas. Badges cerrados que se pueden filtrar, y un audio
            obligatorio en el 100 % de las cuentas activas.
          </SectionTitle>
          <ul className="mt-8 grid gap-3 text-sm sm:grid-cols-2">
            {[
              { icon: AudioLines, t: "Hasta 2 demos MP3/WAV" },
              { icon: MapPin, t: "Radio de 5 a 100 km" },
              { icon: SlidersHorizontal, t: "Filtros por badges" },
              { icon: Lock, t: "Foto cifrada hasta el match" },
            ].map(({ icon: Icon, t }) => (
              <li key={t} className="flex items-center gap-2.5 rounded-xl border bg-card px-3 py-2.5">
                <Icon className="size-4 text-primary" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border bg-card p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">Filtros técnicos</p>
              <p className="font-mono text-xs text-muted-foreground">L&apos;Hospitalet · 25 km</p>
            </div>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 font-mono text-[11px] text-primary">
              3 activos
            </span>
          </div>
          <div className="mt-5 space-y-5">
            {BADGE_GROUPS.map((g, gi) => (
              <div key={g.label}>
                <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                  {g.label}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {g.items.map((item, i) => {
                    const on = (gi + i) % 3 === 0
                    return (
                      <span
                        key={item}
                        className={cn(
                          "rounded-full border px-3 py-1 text-xs",
                          on
                            ? "border-primary bg-primary text-primary-foreground"
                            : "text-muted-foreground"
                        )}
                      >
                        {item}
                      </span>
                    )
                  })}
                </div>
              </div>
            ))}
            <div>
              <div className="flex justify-between font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                <span>Radio</span>
                <span className="text-foreground">25 km</span>
              </div>
              <div className="relative mt-3 h-1.5 rounded-full bg-muted">
                <div className="absolute inset-y-0 left-0 w-[21%] rounded-full bg-primary" />
                <div className="absolute top-1/2 left-[21%] size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-background" />
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[10px] text-muted-foreground">
                <span>5 km</span>
                <span>100 km</span>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-dashed px-3 py-2.5 text-xs text-muted-foreground">
              <Sparkles className="size-3.5" />
              Filtro de afinidad técnica IA
              <span className="ml-auto font-mono">Plan Pro · v2</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

type Cell = boolean | "partial"

const COMPARISON: { feature: string; values: [Cell, Cell, Cell, Cell] }[] = [
  { feature: "Juzgas por el audio antes que por la foto", values: [true, false, false, false] },
  { feature: "Audio obligatorio en todos los perfiles", values: [true, false, false, false] },
  { feature: "Mecanismo contra el ghosting", values: [true, false, false, false] },
  { feature: "Primer mensaje gratis", values: [true, false, "partial", true] },
  { feature: "Etiquetas técnicas filtrables", values: [true, "partial", "partial", false] },
  { feature: "Experiencia ágil tipo swipe", values: [true, false, true, false] },
]

function CellMark({ v }: { v: Cell }) {
  if (v === true)
    return (
      <span className="inline-grid size-6 place-items-center rounded-full bg-primary/15 text-primary">
        <Check className="size-3.5" />
        <span className="sr-only">Sí</span>
      </span>
    )
  if (v === "partial")
    return (
      <span className="inline-grid size-6 place-items-center rounded-full bg-muted text-muted-foreground">
        <Minus className="size-3.5" />
        <span className="sr-only">Parcial</span>
      </span>
    )
  return (
    <span className="inline-grid size-6 place-items-center text-muted-foreground/60">
      <X className="size-3.5" />
      <span className="sr-only">No</span>
    </span>
  )
}

function Comparison() {
  const cols = ["SyncPocket", "Directorios clásicos", "Apps tipo swipe", "Grupos de Facebook"]
  return (
    <section id="comparativa" className="defer-render scroll-mt-20 border-y bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionTitle eyebrow="Comparativa" title="Lo que nadie más ataca de frente.">
          Hay directorios veteranos y apps ágiles, pero ninguno quita la foto de la ecuación
          ni pone fecha de caducidad a las conversaciones.
        </SectionTitle>
        <div className="mt-12 overflow-x-auto rounded-3xl border bg-background">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b bg-card/60">
                <th className="px-5 py-4 text-left font-medium text-muted-foreground">
                  Característica
                </th>
                {cols.map((c, i) => (
                  <th
                    key={c}
                    className={cn(
                      "px-4 py-4 text-center font-semibold",
                      i === 0 ? "bg-primary/10 text-primary" : "text-muted-foreground"
                    )}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.feature} className="border-b last:border-0">
                  <td className="px-5 py-3.5">{row.feature}</td>
                  {row.values.map((v, i) => (
                    <td key={i} className={cn("px-4 py-3.5 text-center", i === 0 && "bg-primary/5")}>
                      <CellMark v={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

function Venues() {
  return (
    <section id="locales" className="defer-render scroll-mt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Eyebrow>Locales de ensayo y estudios</Eyebrow>
            <span className="rounded-full border px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
              PRÓXIMAMENTE · v2
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-balance sm:text-3xl">
            ¿Tienes un local? Llega a las bandas justo cuando acaban de formarse.
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Tarjetas nativas en el Feed de los músicos de tu zona, etiquetadas como “Espacio
            recomendado”, con botón directo “Ver local” y métricas de impresiones y clics. Sin
            spam entre posts.
          </p>
        </div>
        <div className="rounded-3xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
              Espacio recomendado
            </span>
            <Store className="size-4 text-muted-foreground" />
          </div>
          <p className="mt-3 text-lg font-semibold">Sala Riff · L&apos;Hospitalet</p>
          <p className="text-sm text-muted-foreground">Sala insonorizada con backline · desde 12 €/h</p>
          <div className="mt-4 h-10 opacity-60">
            <Waveform bars={40} seed={9} />
          </div>
          <div className="mt-4 flex h-10 items-center justify-center rounded-xl border text-sm font-medium">
            Ver local
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

function FinalCta() {
  return (
    <section id="empezar" className="defer-render scroll-mt-20 border-t">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-primary/30 bg-card px-6 py-16 text-center sm:px-12">
          <div aria-hidden className="scope-grid absolute inset-0 opacity-70" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 opacity-30">
            <Waveform bars={48} seed={4} />
          </div>
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              Tu próximo ensayo empieza con <span className="text-primary">una demo</span>.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
              Sube tu mejor toma, configura tus badges y empieza a audicionar músicos de tu
              zona hoy mismo. Gratis.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="#empezar"
                className={cn(linkButton(), "h-12 rounded-2xl px-6 text-base font-semibold")}
              >
                Crear cuenta de músico
                <ArrowRight className="size-4" />
              </a>
              <a
                href="#empezar"
                className={cn(linkButton("outline"), "h-12 rounded-2xl bg-background px-6 text-base")}
              >
                Ya tengo cuenta
              </a>
            </div>
            <p className="mt-6 font-mono text-xs text-muted-foreground">
              Muro cerrado · sin escaparate público · solo músicos registrados
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

const FOOTER_LINKS = [
  {
    title: "Producto",
    links: NAV,
  },
  {
    title: "Comunidad",
    links: [
      { href: "#empezar", label: "Crear cuenta de músico" },
      { href: "#locales", label: "Locales y estudios" },
      { href: "/llms.txt", label: "Resumen para agentes IA" },
    ],
  },
  {
    title: "Proyecto",
    links: [
      { href: "/about", label: "Sobre SyncPocket" },
      { href: "/contact", label: "Contacto" },
      { href: "/privacy", label: "Privacidad" },
    ],
  },
]

function Footer() {
  return (
    <footer className="border-t bg-card/40 text-sm text-muted-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="max-w-xs leading-relaxed">
            Deja que tu música hable por ti. Matchmaking musical para encontrar banda por cómo
            suenas, no por tu foto.
          </p>
        </div>
        {FOOTER_LINKS.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <p className="font-mono text-xs tracking-widest text-foreground uppercase">
              {group.title}
            </p>
            <ul className="mt-4 space-y-1">
              {group.links.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="inline-flex min-h-8 items-center transition hover:text-foreground"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <p className="font-mono text-xs tracking-widest text-foreground uppercase">
            Información
          </p>
          <ul className="mt-4 space-y-3">
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-primary" />
              Área de Barcelona
            </li>
            <li className="flex items-center gap-2">
              <Lock className="size-4 text-primary" />
              Foto cifrada hasta el match
            </li>
            <li className="flex items-center gap-2">
              <BadgeCheck className="size-4 text-primary" />
              Gratis para músicos
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 font-mono text-xs sm:flex-row sm:justify-between sm:px-6">
          <p>© 2026 SyncPocket · Proyecto académico</p>
          <p>
            Pulsa <kbd className="rounded border px-1.5 py-0.5 text-foreground">D</kbd> para
            cambiar entre tema claro y oscuro
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ */

// Datos estructurados (schema.org) para buscadores y agentes de IA.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "SyncPocket",
      url: SITE,
      slogan: "Deja que tu música hable por ti",
      areaServed: "Barcelona",
      sameAs: [REPO],
      knowsAbout: ["matchmaking musical", "audiciones a ciegas", "buscar banda"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "SyncPocket",
      inLanguage: "es",
      publisher: { "@id": `${SITE}/#organization` },
    },
    {
      "@type": "WebApplication",
      name: "SyncPocket",
      url: SITE,
      applicationCategory: "SocialNetworkingApplication",
      keywords: "matchmaking musical, audiciones a ciegas, buscar banda, músicos locales",
      operatingSystem: "Web",
      inLanguage: "es",
      description:
        "Matchmaking musical para músicos locales: audiciones a ciegas, perfiles sonoros por badges y chats anti-ghosting de 48 horas.",
      featureList: [
        "Feed de Audiciones a Ciegas",
        "Chat Anti-Ghosting de 48 horas",
        "Perfil Sonoro por Badges",
        "Filtros por instrumento, género, nivel, equipo y distancia",
      ],
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      publisher: { "@id": `${SITE}/#organization` },
    },
  ],
}
