import { Check, Lock, Send, Timer } from "@/components/landing/icons"

import { hms, PRESETS } from "@/components/landing/data"

// Componente de servidor: estado inicial "Recién creado". La cuenta atrás y los botones
// los anima el script inline de landing-script.ts.
function CountdownDemo() {
  return (
    <div data-countdown>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Simular tiempo restante">
        {PRESETS.map((p, i) => (
          <button
            key={p.label}
            data-preset={i}
            type="button"
            className={
              "rounded-full border px-3 py-1 font-mono text-xs transition " +
              (i === 0
                ? "border-primary bg-primary/10 text-foreground"
                : "text-muted-foreground hover:text-foreground")
            }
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
          data-cd-bar
          aria-live="polite"
          className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b bg-primary/5 px-4 py-2.5 text-xs transition-colors"
        >
          <span
            data-cd-perm
            hidden
            className="flex items-center gap-1.5 font-mono font-semibold text-primary"
          >
            <Check className="size-4" /> Chat permanente
          </span>
          <span data-cd-exp hidden className="flex items-center gap-1.5 font-mono font-semibold">
            <Lock className="size-4" /> 00:00:00 · EXPIRADO
          </span>
          <span
            data-cd-clock
            className="flex items-center gap-1.5 font-mono text-sm font-semibold text-primary tabular-nums"
          >
            <Timer className="size-4" />
            <span data-cd-time>{hms(PRESETS[0].seconds)}</span>
          </span>
          <span data-cd-wait className="text-muted-foreground">
            Esperando respuesta de @bateria_bcn para desactivar el reloj
          </span>
        </div>

        {/* Hilo */}
        <div className="relative">
          <div data-cd-thread className="flex min-h-56 flex-col gap-3 px-4 py-5">
            <p className="mx-auto rounded-full bg-muted px-3 py-1 text-[11px] text-muted-foreground">
              Hoy 12:30 · Tenéis 48 h para escribir ambos
            </p>
            <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-primary px-3.5 py-2 text-sm text-primary-foreground">
              ¡Buenas! Me flipó tu Demo 1, ¿buscas bajista para funk/rock?
              <span className="mt-0.5 block text-right text-[10px]">12:44 · Enviado</span>
            </div>
            <div
              data-cd-reply
              hidden
              className="mr-auto max-w-[80%] rounded-2xl rounded-bl-md bg-muted px-3.5 py-2 text-sm animate-in fade-in slide-in-from-left-2"
            >
              ¡Claro! ¿Ensayamos el sábado en L&apos;Hospitalet?
              <span className="mt-0.5 block text-[10px] text-muted-foreground">Ahora</span>
            </div>
            <p
              data-cd-reply
              hidden
              className="mx-auto rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-[11px] font-medium text-foreground animate-in fade-in"
            >
              ¡Sincronización completada! Este chat ya es permanente
            </p>
            <p className="mt-auto text-center text-[11px] text-muted-foreground">
              Conversación 100 % humana · sin respuestas generadas por IA
            </p>
          </div>

          <div
            data-cd-expired
            hidden
            className="absolute inset-x-4 top-1/2 -translate-y-1/2 rounded-2xl border bg-card p-4 text-center shadow-lg animate-in fade-in zoom-in-95"
          >
            <Lock className="mx-auto size-5" />
            <p className="mt-2 text-sm font-semibold">
              Tiempo agotado: chat autodestruido por inactividad
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              No hubo respuesta mutua en 48 h. Podréis volver a cruzaros en el Feed tras 30 días
              de enfriamiento.
            </p>
          </div>
        </div>

        {/* Pie */}
        <div className="flex items-center gap-2 border-t p-3">
          <button
            data-cd-reset
            hidden
            type="button"
            className="h-10 w-full rounded-xl bg-primary text-sm font-semibold text-primary-foreground"
          >
            Reiniciar la demo
          </button>
          <div
            data-cd-input
            className="flex h-10 flex-1 items-center rounded-xl border px-3 text-sm text-muted-foreground"
          >
            Simula la respuesta del otro músico →
          </div>
          <button
            data-cd-respond
            type="button"
            className="flex h-10 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:brightness-110 disabled:opacity-40"
          >
            <Send className="size-4" />
            Responder
          </button>
        </div>
      </div>
    </div>
  )
}

export { CountdownDemo }
