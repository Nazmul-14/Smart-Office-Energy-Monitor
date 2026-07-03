"use client"

import { BarChart3 } from "lucide-react"
import { type Room, roomPower, totalPower } from "@/lib/office-data"

interface AnalyticsPanelProps {
  rooms: Room[]
}

const BAR_COLORS = ["bg-chart-1", "bg-chart-2", "bg-chart-4"]

export function AnalyticsPanel({ rooms }: AnalyticsPanelProps) {
  const total = totalPower(rooms)
  const max = Math.max(1, ...rooms.map(roomPower))

  // Rough cost estimate: assume $0.15 / kWh, current draw held for an hour
  const hourlyCost = ((total / 1000) * 0.15).toFixed(2)

  return (
    <section
      aria-label="Room-wise power usage"
      className="rounded-xl border border-border bg-card p-5"
    >
      <header className="mb-4 flex items-center gap-2">
        <div className="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary">
          <BarChart3 aria-hidden="true" className="size-4" />
        </div>
        <h2 className="text-sm font-semibold text-foreground">Power Breakdown</h2>
      </header>

      <div className="space-y-4">
        {rooms.map((room, i) => {
          const power = roomPower(room)
          const pctOfTotal = total > 0 ? Math.round((power / total) * 100) : 0
          const barWidth = (power / max) * 100
          return (
            <div key={room.id}>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">{room.name}</span>
                <span className="font-mono text-muted-foreground">
                  {power} W &middot; {pctOfTotal}%
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-secondary">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${BAR_COLORS[i % BAR_COLORS.length]}`}
                  style={{ width: `${barWidth}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-4">
        <div>
          <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Total load</p>
          <p className="font-mono text-lg font-semibold text-primary tabular-nums">{total} W</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Est. cost / hr</p>
          <p className="font-mono text-lg font-semibold text-foreground tabular-nums">${hourlyCost}</p>
        </div>
      </div>
    </section>
  )
}
