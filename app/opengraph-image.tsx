import { ImageResponse } from "next/og"

// Imagen para previsualizaciones (redes, chats, agentes). Se genera en el build y solo la
// piden los rastreadores: no añade peticiones a la carga de la página.
export const alt = "SyncPocket · Deja que tu música hable por ti"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const BARS = Array.from({ length: 48 }, (_, i) =>
  Math.round((0.18 + Math.abs(Math.sin(i * 0.55 + 4) * 0.6 + Math.sin(i * 1.7 + 8) * 0.4) * 0.82) * 100)
)

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0A0A0C",
          color: "#F2F5F3",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 40, fontWeight: 700 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "#00FF66",
              display: "flex",
            }}
          />
          <div style={{ display: "flex" }}>
            <span>Sync</span>
            <span style={{ color: "#00FF66", marginLeft: -3 }}>Pocket</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>
          <span>Deja que tu música</span>
          <span style={{ color: "#00FF66" }}>hable por ti.</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, height: 90 }}>
          {BARS.map((h, i) => (
            <div
              key={i}
              style={{ width: 14, height: `${h}%`, borderRadius: 7, background: i < 20 ? "#00FF66" : "#1F3A2A" }}
            />
          ))}
        </div>
      </div>
    ),
    size
  )
}
