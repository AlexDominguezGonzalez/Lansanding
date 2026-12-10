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
} from "@/components/landing/icons"

import { fmt, PROFILES } from "@/components/landing/data"
import { Waveform } from "@/components/landing/waveform"

// Componente de servidor: el HTML inicial se pinta aquí y la interactividad la añade
// el script inline de landing-script.ts (sin chunks de JS de cliente → menos peticiones).
const INITIAL_TIME = 18

function AuditionCard() {
  const profile = PROFILES[0]

  return (
    <div data-audition className="relative">
      {/* Halo verde detrás de la tarjeta */}
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--primary)_16%,transparent),transparent)]"
      />

      <div
        data-face
        className="rounded-3xl border bg-card p-4 shadow-2xl shadow-black/20 transition-all duration-300 sm:p-5"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
            Audición a ciegas
          </span>
          <span data-count className="font-mono text-[11px] text-muted-foreground">
            1/{PROFILES.length}
          </span>
        </div>

        {/* Pantalla del osciloscopio */}
        <div className="scope-grid mt-3 overflow-hidden rounded-2xl border border-primary/15 bg-background px-3 pt-4 pb-3">
          <div
            data-slider
            role="slider"
            tabIndex={0}
            aria-label="Posición de reproducción"
            aria-valuemin={0}
            aria-valuemax={profile.duration}
            aria-valuenow={INITIAL_TIME}
            aria-valuetext={`${fmt(INITIAL_TIME)} de ${fmt(profile.duration)}`}
            className="h-24 cursor-pointer rounded-md sm:h-28"
          >
            <Waveform bars={56} seed={1} progress={INITIAL_TIME / profile.duration} />
          </div>
          <p className="mt-3 flex items-center justify-center gap-1.5 font-mono text-[10px] tracking-widest text-primary/80 uppercase">
            <EyeOff className="size-3" />
            Audio activo · Foto oculta hasta match
          </p>
        </div>

        {/* Controles */}
        <div className="mt-4 flex items-center gap-3">
          <button
            data-act="play"
            type="button"
            aria-label="Reproducir demo"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
          >
            <span data-i-play>
              <Play className="size-5 translate-x-px" />
            </span>
            <span data-i-pause hidden>
              <Pause className="size-5" />
            </span>
          </button>
          <div className="min-w-0 flex-1">
            <div className="h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                data-bar
                className="h-full rounded-full bg-primary transition-[width] duration-200"
                style={{ width: `${(INITIAL_TIME / profile.duration) * 100}%` }}
              />
            </div>
            <div className="mt-1 flex justify-between font-mono text-[11px] text-muted-foreground tabular-nums">
              <span data-cur>{fmt(INITIAL_TIME)}</span>
              <span data-dur>{fmt(profile.duration)}</span>
            </div>
          </div>
          <button
            data-act="mute"
            type="button"
            aria-label="Silenciar"
            className="grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <span data-i-vol>
              <Volume2 className="size-4" />
            </span>
            <span data-i-muted hidden>
              <VolumeX className="size-4" />
            </span>
          </button>
          <div
            data-demos
            className="hidden shrink-0 rounded-full border p-0.5 font-mono text-[11px] sm:flex"
          >
            {[0, 1].map((d) => (
              <button
                key={d}
                data-act="demo"
                data-demo={d}
                type="button"
                className={
                  "rounded-full px-2.5 py-1 transition " +
                  (d === 0
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground")
                }
              >
                Demo {d + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Ficha técnica */}
        <div className="mt-4 border-t border-dashed pt-4">
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
            <div>
              <p data-alias className="text-lg font-semibold tracking-tight">
                {profile.alias}
              </p>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Guitar className="size-3.5" />
                <span data-instr>{profile.instrument}</span>
                <span aria-hidden>·</span>
                <MapPin className="size-3.5" />
                <span data-km>{profile.km} km</span>
              </p>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Music className="size-3.5" />
              <span data-demo-name>“{profile.demos[0]}”</span>
            </p>
          </div>
          <div data-badges className="mt-3 flex flex-wrap gap-1.5">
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
          data-act="left"
          type="button"
          className="flex h-12 items-center justify-center gap-2 rounded-2xl border bg-card text-sm font-medium transition hover:bg-muted"
        >
          <X className="size-4" />
          Descarte
        </button>
        <button
          data-act="right"
          type="button"
          className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-primary text-sm font-semibold text-primary-foreground transition hover:brightness-110"
        >
          <PickIcon className="size-4" />
          Like / Púa
        </button>
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">
        Demo interactiva — prueba a darle Like a la batería.
      </p>

      <MatchOverlay />
    </div>
  )
}

function MatchOverlay() {
  return (
    <div
      data-match
      hidden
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
      <p data-match-text className="mt-3 text-sm text-muted-foreground" />
      <p className="mt-4 rounded-xl border border-warn/40 bg-warn/10 px-3 py-2 text-xs text-foreground">
        Tenéis <strong className="font-mono">48:00:00</strong> para escribir ambos antes de
        que el chat se autodestruya.
      </p>
      <div className="mt-5 flex w-full flex-col gap-2 sm:flex-row">
        <button
          data-act="close"
          type="button"
          className="h-10 flex-1 rounded-xl border text-sm font-medium transition hover:bg-muted"
        >
          Seguir escuchando
        </button>
        <a
          data-act="close"
          href="#chat-48h"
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
