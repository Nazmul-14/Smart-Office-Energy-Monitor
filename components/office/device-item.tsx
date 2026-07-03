"use client"

import { Fan, Lightbulb } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Device } from "@/lib/office-data"

interface DeviceItemProps {
  device: Device
  onToggle: (id: string) => void
}

export function DeviceItem({ device, onToggle }: DeviceItemProps) {
  const isLight = device.type === "light"
  const on = device.on

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-lg border p-3 transition-colors",
        on
          ? isLight
            ? "border-glow/40 bg-glow/5"
            : "border-primary/40 bg-primary/5"
          : "border-border bg-secondary/40",
      )}
    >
      {/* Icon with glow / spin */}
      <div
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-md transition-colors",
          on ? (isLight ? "bg-glow/15" : "bg-primary/15") : "bg-muted",
        )}
      >
        {isLight ? (
          <Lightbulb
            aria-hidden="true"
            className={cn(
              "size-5 transition-all",
              on
                ? "text-glow animate-glow-pulse [filter:drop-shadow(0_0_6px_var(--glow))]"
                : "text-muted-foreground",
            )}
          />
        ) : (
          <Fan
            aria-hidden="true"
            className={cn(
              "size-5 transition-colors",
              on ? "text-primary animate-fan [filter:drop-shadow(0_0_5px_var(--primary))]" : "text-muted-foreground",
            )}
          />
        )}
      </div>

      {/* Label + status */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">{device.name}</p>
        <p className="font-mono text-xs text-muted-foreground">
          {on ? `${device.watts} W` : "Standby"}
        </p>
      </div>

      {/* Toggle switch */}
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={`Toggle ${device.name} ${on ? "off" : "on"}`}
        onClick={() => onToggle(device.id)}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          on
            ? isLight
              ? "border-glow/50 bg-glow/80"
              : "border-primary/50 bg-primary/80"
            : "border-border bg-input",
        )}
      >
        <span
          className={cn(
            "inline-block size-4 transform rounded-full bg-background shadow transition-transform",
            on ? "translate-x-6" : "translate-x-1",
          )}
        />
      </button>
    </div>
  )
}
