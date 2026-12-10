// Datos de las demos interactivas. Los usan tanto los componentes de servidor (HTML
// inicial) como el script inline de landing-script.ts (se serializan a JSON).

export type Profile = {
  alias: string
  instrument: string
  km: number
  demos: [string, string?]
  duration: number
  badges: string[]
  /** Si el otro músico ya te dio Like: al darle tú, hay Match */
  likesYou: boolean
}

export const PROFILES: Profile[] = [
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

const H = 3600

export const PRESETS = [
  { label: "Recién creado", seconds: 47 * H + 59 * 60 + 59 },
  { label: "< 12 h", seconds: 9 * H + 12 * 60 + 40 },
  { label: "< 2 h", seconds: 1 * H + 42 * 60 + 10 },
  { label: "Últimos segundos", seconds: 6 },
]

export function fmt(s: number) {
  const m = Math.floor(s / 60)
  const r = Math.floor(s % 60)
  return `${m}:${r.toString().padStart(2, "0")}`
}

export function hms(total: number) {
  const s = Math.max(0, Math.floor(total))
  const h = Math.floor(s / H)
  const m = Math.floor((s % H) / 60)
  const r = s % 60
  return [h, m, r].map((n) => n.toString().padStart(2, "0")).join(":")
}
