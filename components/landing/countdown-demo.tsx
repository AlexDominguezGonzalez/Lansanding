"use client"

import * as React from "react"
import { Check, Lock, Send, Timer } from "lucide-react"

import { cx } from "@/components/landing/cx"

const H = 3600

const PRESETS = [
  { label: "Recién creado", seconds: 47 * H + 59 * 60 + 59 },
  { label: "< 12 h", seconds: 9 * H + 12 * 60 + 40 },
  { label: "< 2 h", seconds: 1 * H + 42 * 60 + 10 },
  { label: "Últimos segundos", seconds: 6 },
]

function hms(total: number) {
  const s = Math.max(0, Math.floor(total))
  const h = Math.floor(s / H)
  const m = Math.floor((s % H) / 60)
  const r = s % 60
  return [h, m, r].map((n) => n.toString().padStart(2, "0")).join(":")
}

type State = "ticking" | "permanent" | "expired"

function CountdownDemo() {
  const [preset, setPreset] = React.useState(0)
  const [remaining, setRemaining] = React.useState(PRESETS[0].seconds)
  const [state, setState] = React.useState<State>("ticking")

  React.useEffect(() => {
    if (state !== "ticking") return
    const id = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setState("expired")
          return 0
        }
        return r - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [state])

  function choose(i: number) {
    setPreset(i)
    setRemaining(PRESETS[i].seconds)
    setState("ticking")
  }

  const level = remaining > 12 * H ? "ok" : remaining > 2 * H ? "warn" : "alert"

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Simular tiempo restante">
        {PRESETS.map((p, i) => (
          <button
            key={p.label}
            type="button"
            onClick={() => choose(i)}
            className={cx(
              "rounded-full border px-3 py-1 font-mono text-xs transition",
              preset === i && state === "ticking"
                ? "border-primary bg-primary/10 text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-3xl border bg-card shadow-2xl shadow-black/20">
        {/* Cabecera del contacto */}
        <div className="flex items-center gap-3 border-b px-4 py-3">
          <div className="grid size-9 place-items-center rounded-xl bg-primary text-xs font-bold text-primary-foreground">
            BB
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">@bateria_bcn · Batería</p>
            <p className="text-xs text-muted-foreground">Match de hoy · 12:30</p>
          </div>
        </div>

        {/* Barra de cuenta atrás */}
        <div
          aria-live="polite"
          className={cx(
            "flex flex-wrap items-center gap-x-3 gap-y-1 border-b px-4 py-2.5 text-xs transition-colors",
            state === "permanent" && "bg-primary/10",
            state === "expired" && "bg-foreground text-background",
            state === "ticking" && level === "ok" && "bg-primary/5",
            state === "ticking" && level === "warn" && "bg-warn/10",
            state === "ticking" && level === "alert" && "bg-alert/10"
          )}
        >
          {state === "permanent" ? (
            <span className="flex items-center gap-1.5 font-mono font-semibold text-primary">
              <Check className="size-4" /> Chat permanente
            </span>
          ) : state === "expired" ? (
            <span className="flex items-center gap-1.5 font-mono font-semibold">
              <Lock className="size-4" /> 00:00:00 · EXPIRADO
            </span>
          ) : (
            <>
              <span
                className={cx(
                  "flex items-center gap-1.5 font-mono text-sm font-semibold tabular-nums",
                  level === "ok" && "text-primary",
                  level === "warn" && "text-warn",
                  level === "alert" && "animate-pulse text-alert"
                )}
              >
                <Timer className="size-4" />
                {hms(remaining)}
              </span>
              <span className="text-muted-foreground">
                Esperando respuesta de @bateria_bcn para desactivar el reloj
              </span>
            </>
          )}
        </div>

        {/* Hilo */}
        <div className="relative">
        <div
          className={cx(
            "flex min-h-56 flex-col gap-3 px-4 py-5",
            state === "expired" && "opacity-30"
          )}
        >
          <p className="mx-auto rounded-full bg-muted px-3 py-1 text-[11px] text-muted-foreground">
            Hoy 12:30 · Tenéis 48 h para escribir ambos
          </p>
          <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-primary px-3.5 py-2 text-sm text-primary-foreground">
            ¡Buenas! Me flipó tu Demo 1, ¿buscas bajista para funk/rock?
            <span className="mt-0.5 block text-right text-[10px]">12:44 · Enviado</span>
          </div>
          {state === "permanent" && (
            <>
              <div className="mr-auto max-w-[80%] rounded-2xl rounded-bl-md bg-muted px-3.5 py-2 text-sm animate-in fade-in slide-in-from-left-2">
                ¡Claro! ¿Ensayamos el sábado en L&apos;Hospitalet?
                <span className="mt-0.5 block text-[10px] text-muted-foreground">Ahora</span>
              </div>
              <p className="mx-auto rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[11px] font-medium text-foreground animate-in fade-in">
                ¡Sincronización completada! Este chat ya es permanente
              </p>
            </>
          )}
          <p className="mt-auto text-center text-[11px] text-muted-foreground">
            Conversación 100 % humana · sin respuestas generadas por IA
          </p>
        </div>

        {state === "expired" && (
          <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 rounded-2xl border bg-card p-4 text-center shadow-lg animate-in fade-in zoom-in-95">
            <Lock className="mx-auto size-5" />
            <p className="mt-2 text-sm font-semibold">
              Tiempo agotado: chat autodestruido por inactividad
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              No hubo respuesta mutua en 48 h. Podréis volver a cruzaros en el Feed tras 30 días
              de enfriamiento.
            </p>
          </div>
        )}
        </div>

        {/* Pie */}
        <div className="flex items-center gap-2 border-t p-3">
          {state === "expired" ? (
            <button
              type="button"
              onClick={() => choose(0)}
              className="h-10 w-full rounded-xl bg-primary text-sm font-semibold text-primary-foreground"
            >
              Reiniciar la demo
            </button>
          ) : (
            <>
              <div className="flex h-10 flex-1 items-center rounded-xl border px-3 text-sm text-muted-foreground">
                {state === "permanent" ? "Escribe un mensaje…" : "Simula la respuesta del otro músico →"}
              </div>
              <button
                type="button"
                disabled={state === "permanent"}
                onClick={() => setState("permanent")}
                className="flex h-10 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:brightness-110 disabled:opacity-40"
              >
                <Send className="size-4" />
                Responder
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export { CountdownDemo }
