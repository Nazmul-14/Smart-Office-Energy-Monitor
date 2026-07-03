"use client"

import { AlertTriangle, BellRing, ShieldCheck } from "lucide-react"
import { cn } from "@/lib/utils"

export type AlertLevel = "warning" | "critical"

export interface Alert {
  id: string
  level: AlertLevel
  title: string
  detail: string
}

interface AlertsPanelProps {
  alerts: Alert[]
}

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  return (
    <section
      aria-label="Active alerts"
      className="flex flex-col rounded-xl border border-border bg-card p-5"
    >
      <header className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-md bg-destructive/15 text-destructive">
            <BellRing aria-hidden="true" className="size-4" />
          </div>
          <h2 className="text-sm font-semibold text-foreground">Active Alerts</h2>
        </div>
        <span
          className={cn(
            "rounded-full px-2 py-0.5 font-mono text-xs font-semibold",
            alerts.length > 0
              ? "bg-destructive/15 text-destructive"
              : "bg-secondary text-muted-foreground",
          )}
        >
          {alerts.length}
        </span>
      </header>

      {alerts.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border py-8 text-center">
          <ShieldCheck aria-hidden="true" className="size-7 text-chart-4" />
          <p className="text-sm text-muted-foreground">All systems nominal</p>
        </div>
      ) : (
        <ul className="space-y-2.5">
          {alerts.map((alert) => (
            <li
              key={alert.id}
              className={cn(
                "flex gap-3 rounded-lg border p-3",
                alert.level === "critical"
                  ? "border-destructive/50 bg-destructive/10"
                  : "border-glow/40 bg-glow/5",
              )}
            >
              <AlertTriangle
                aria-hidden="true"
                className={cn(
                  "mt-0.5 size-4 shrink-0",
                  alert.level === "critical"
                    ? "text-destructive animate-alert-blink"
                    : "text-glow",
                )}
              />
              <div className="min-w-0">
                <p
                  className={cn(
                    "text-sm font-medium",
                    alert.level === "critical" ? "text-destructive" : "text-foreground",
                  )}
                >
                  {alert.title}
                </p>
                <p className="text-xs text-muted-foreground text-pretty">{alert.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
