import { cx } from "@/components/landing/cx"

// Alturas deterministas (no Math.random) para que servidor y cliente rendericen igual
function barHeights(count: number, seed: number) {
  return Array.from({ length: count }, (_, i) => {
    const v =
      Math.abs(Math.sin(i * 0.55 + seed) * 0.6 + Math.sin(i * 1.7 + seed * 2) * 0.4)
    return Math.round((0.18 + v * 0.82) * 100)
  })
}

function Waveform({
  bars = 48,
  seed = 1,
  playing = false,
  progress = 0,
  className,
}: {
  bars?: number
  seed?: number
  playing?: boolean
  /** 0..1 — las barras ya reproducidas se pintan en verde */
  progress?: number
  className?: string
}) {
  const heights = barHeights(bars, seed)

  return (
    <div
      aria-hidden
      className={cx(
        "flex h-full items-center gap-[3px]",
        playing && "wave-playing",
        className
      )}
    >
      {heights.map((h, i) => (
        <span
          key={i}
          className={cx(
            "wave-bar w-full flex-1 rounded-full transition-colors duration-300",
            i / bars <= progress ? "bg-primary" : "bg-primary/25"
          )}
          style={{
            height: `${h}%`,
            animationDelay: `${(i % 9) * -0.11}s`,
          }}
        />
      ))}
    </div>
  )
}

export { Waveform }
