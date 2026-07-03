"use client"

import { useEffect, useState } from "react"
import { Activity, Clock, Cpu, Zap } from "lucide-react"

interface DashboardHeaderProps {
  totalWatts: number
  activeDevices: number
  totalDevices: number
}

export function DashboardHeader({ totalWatts, activeDevices, totalDevices }: DashboardHeaderProps) {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const time = now
    ? now.toLocaleTimeString("en-US", { hour12: false })
    : "--:--:--"
  const date = now
    ? now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
    : ""

  return (
    <header className="rounded-xl border border-border bg-card/80 p-5 backdrop-blur">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-lg bg-primary/15 text-primary [box-shadow:0_0_20px_-4px_var(--primary)]">
            <Cpu aria-hidden="true" className="size-6" />
          </div>
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-foreground text-balance sm:text-2xl">
              Office Energy Monitor
            </h1>
            <p className="text-xs text-muted-foreground">Smart building &middot; Live telemetry</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Stat
            icon={<Clock aria-hidden="true" className="size-4" />}
            label={date || "Local time"}
            value={time}
            valueClass="text-foreground"
          />
          <Stat
            icon={<Zap aria-hidden="true" className="size-4" />}
            label="Total power"
            value={`${totalWatts} W`}
            valueClass="text-primary [text-shadow:0_0_12px_var(--primary)]"
          />
          <Stat
            icon={<Activity aria-hidden="true" className="size-4" />}
            label="Devices active"
            value={`${activeDevices}/${totalDevices}`}
            valueClass="text-glow"
          />
        </div>
      </div>
    </header>
  )
}

function Stat({
  icon,
  label,
  value,
  valueClass,
}: {
  icon: React.ReactNode
  label: string
  value: string
  valueClass?: string
}) {
  return (
    <div className="rounded-lg border border-border bg-secondary/50 px-4 py-2.5">
      <div className="flex items-center gap-1.5 text-muted-foreground">
        {icon}
        <span className="truncate text-[11px] uppercase tracking-wide">{label}</span>
      </div>
      <p className={`mt-0.5 font-mono text-lg font-semibold tabular-nums ${valueClass ?? ""}`}>
        {value}
      </p>
    </div>
  )
}
