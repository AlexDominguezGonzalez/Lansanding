"use client"

import * as React from "react"
import {
  EyeOff,
  Guitar,
  MapPin,
  Music,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react"

import { cx } from "@/components/landing/cx"
import { Waveform } from "@/components/landing/waveform"

type Profile = {
  alias: string
  instrument: string
  km: number
  demos: [string, string?]
  duration: number
  badges: string[]
  /** Si el otro músico ya te dio Like: al darle tú, hay Match */
  likesYou: boolean
}

const PROFILES: Profile[] = [
  {
    alias: "@bateria_bcn",
    instrument: "Batería",
    km: 4,
    demos: ["Groove Funk 110 BPM", "Shuffle en 6/8"],
    duration: 45,
    badges: ["Nivel avanzado", "Equipo propio", "Doble pedal"],
    likesYou: true,
  },
  {
    alias: "@guitarrista_lh",
    instrument: "Guitarra",
    km: 2,
    demos: ["Riff alt-rock en Drop D"],
    duration: 38,
    badges: ["Intermedio", "Composición propia"],
    likesYou: false,
  },
  {
    alias: "@teclas_funk",
    instrument: "Teclado",
    km: 11,
    demos: ["Clavinet funk en Mi", "Balada Rhodes"],
    duration: 52,
    badges: ["Profesional", "Fines de semana"],
    likesYou: false,
  },
]

function fmt(s: number) {
  const m = Math.floor(s / 60)
  const r = Math.floor(s % 60)
  return `${m}:${r.toString().padStart(2, "0")}`
}

function AuditionCard() {
  const [index, setIndex] = React.useState(0)
  const [demo, setDemo] = React.useState(0)
  const [playing, setPlaying] = React.useState(false)
  const [muted, setMuted] = React.useState(false)
  const [time, setTime] = React.useState(18)
  const [leaving, setLeaving] = React.useState<"left" | "right" | null>(null)
  const [match, setMatch] = React.useState<Profile | null>(null)

  const profile = PROFILES[index % PROFILES.length]

  React.useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setTime((t) => (t + 0.25 >= profile.duration ? 0 : t + 0.25))
    }, 250)
    return () => window.clearInterval(id)
  }, [playing, profile.duration])

  function next(direction: "left" | "right") {
    setPlaying(false)
    if (direction === "right" && profile.likesYou) {
      setMatch(profile)
      return
    }
    setLeaving(direction)
    window.setTimeout(() => {
      setIndex((i) => i + 1)
      setDemo(0)
      setTime(0)
      setLeaving(null)
    }, 260)
  }

  function closeMatch() {
    setMatch(null)
    setIndex((i) => i + 1)
    setDemo(0)
    setTime(0)
  }

  function seek(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    setTime(ratio * profile.duration)
  }

  return (
    <div className="relative">
      {/* Halo verde detrás de la tarjeta */}
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--primary)_16%,transparent),transparent)]"
      />

      <div
        className={cx(
          "rounded-3xl border bg-card p-4 shadow-2xl shadow-black/20 transition-all duration-300 sm:p-5",
          leaving === "left" && "-translate-x-8 -rotate-3 opacity-0",
          leaving === "right" && "translate-x-8 rotate-3 opacity-0"
        )}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
            Audición a ciegas
          </span>
          <span className="font-mono text-[11px] text-muted-foreground">
            {index % PROFILES.length + 1}/{PROFILES.length}
          </span>
        </div>

        {/* Pantalla del osciloscopio */}
        <div className="scope-grid mt-3 overflow-hidden rounded-2xl border border-primary/15 bg-background px-3 pt-4 pb-3">
          <div
            role="slider"
            tabIndex={0}
            aria-label="Posición de reproducción"
            aria-valuemin={0}
            aria-valuemax={profile.duration}
            aria-valuenow={Math.round(time)}
            aria-valuetext={`${fmt(time)} de ${fmt(profile.duration)}`}
            onClick={seek}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") setTime((t) => Math.min(profile.duration, t + 5))
              if (e.key === "ArrowLeft") setTime((t) => Math.max(0, t - 5))
            }}
            className="h-24 cursor-pointer rounded-md sm:h-28"
          >
            <Waveform
              bars={56}
              seed={index * 3 + demo + 1}
              playing={playing && !muted}
              progress={time / profile.duration}
            />
          </div>
          <p className="mt-3 flex items-center justify-center gap-1.5 font-mono text-[10px] tracking-widest text-primary/80 uppercase">
            <EyeOff className="size-3" />
            Audio activo · Foto oculta hasta match
          </p>
        </div>

        {/* Controles */}
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pausar demo" : "Reproducir demo"}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
          >
            {playing ? <Pause className="size-5" /> : <Play className="size-5 translate-x-px" />}
          </button>
          <div className="min-w-0 flex-1">
            <div className="h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-200"
                style={{ width: `${(time / profile.duration) * 100}%` }}
              />
            </div>
            <div className="mt-1 flex justify-between font-mono text-[11px] text-muted-foreground tabular-nums">
              <span>{fmt(time)}</span>
              <span>{fmt(profile.duration)}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Activar sonido" : "Silenciar"}
            className="grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
          </button>
          {profile.demos[1] && (
            <div className="hidden shrink-0 rounded-full border p-0.5 font-mono text-[11px] sm:flex">
              {[0, 1].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    setDemo(d)
                    setTime(0)
                  }}
                  className={cx(
                    "rounded-full px-2.5 py-1 transition",
                    demo === d
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  Demo {d + 1}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Ficha técnica */}
        <div className="mt-4 border-t border-dashed pt-4">
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
            <div>
              <p className="text-lg font-semibold tracking-tight">{profile.alias}</p>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Guitar className="size-3.5" />
                {profile.instrument}
                <span aria-hidden>·</span>
                <MapPin className="size-3.5" />
                {profile.km} km
              </p>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Music className="size-3.5" />
              “{profile.demos[demo] ?? profile.demos[0]}”
            </p>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {profile.badges.map((b) => (
              <span
                key={b}
                className="rounded-full border border-primary/25 bg-accent px-2.5 py-0.5 font-mono text-[11px] text-accent-foreground"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Decisión */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => next("left")}
          className="flex h-12 items-center justify-center gap-2 rounded-2xl border bg-card text-sm font-medium transition hover:bg-muted"
        >
          <X className="size-4" />
          Descarte
        </button>
        <button
          type="button"
          onClick={() => next("right")}
          className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-primary text-sm font-semibold text-primary-foreground transition hover:brightness-110"
        >
          <PickIcon className="size-4" />
          Like / Púa
        </button>
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">
        Demo interactiva — prueba a darle Like a la batería.
      </p>

      {match && <MatchOverlay profile={match} onClose={closeMatch} />}
    </div>
  )
}

function MatchOverlay({ profile, onClose }: { profile: Profile; onClose: () => void }) {
  return (
    <div
      role="dialog"
      aria-label="Match musical"
      className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-3xl border border-primary/40 bg-card p-6 text-center animate-in fade-in zoom-in-95"
    >
      <p className="font-mono text-[11px] tracking-widest text-primary uppercase">
        Like mutuo
      </p>
      <p className="mt-1 text-3xl font-bold tracking-tight">¡Match musical!</p>
      <div className="mt-5 flex items-center gap-3">
        <Avatar initials="MB" />
        <div className="h-8 w-16">
          <Waveform bars={10} seed={7} playing />
        </div>
        <Avatar initials="BB" />
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        Fotos reveladas por primera vez · {profile.alias} · {profile.instrument}
      </p>
      <p className="mt-4 rounded-xl border border-warn/40 bg-warn/10 px-3 py-2 text-xs text-foreground">
        Tenéis <strong className="font-mono">48:00:00</strong> para escribir ambos antes de
        que el chat se autodestruya.
      </p>
      <div className="mt-5 flex w-full flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={onClose}
          className="h-10 flex-1 rounded-xl border text-sm font-medium transition hover:bg-muted"
        >
          Seguir escuchando
        </button>
        <a
          href="#chat-48h"
          onClick={onClose}
          className="grid h-10 flex-1 place-items-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition hover:brightness-110"
        >
          Romper el hielo ahora
        </a>
      </div>
    </div>
  )
}

function Avatar({ initials }: { initials: string }) {
  return (
    <div className="grid size-16 place-items-center rounded-2xl bg-primary text-lg font-bold text-primary-foreground ring-2 ring-primary/40">
      {initials}
    </div>
  )
}

/** Púa de guitarra: el icono del Like en SyncPocket */
function PickIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 2c4.6 0 9 1.6 9 5.2 0 4.4-5.4 12.3-7.4 14.2a2.2 2.2 0 0 1-3.2 0C8.4 19.5 3 11.6 3 7.2 3 3.6 7.4 2 12 2Z" />
    </svg>
  )
}

export { AuditionCard, PickIcon }
