"use client"

import { useEffect, useMemo, useState } from "react"
import { Clock4, Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  type Room,
  activeCount,
  initialRooms,
  totalPower,
} from "@/lib/office-data"
import { DashboardHeader } from "./dashboard-header"
import { RoomCard } from "./room-card"
import { AnalyticsPanel } from "./analytics-panel"
import { AlertsPanel, type Alert } from "./alerts-panel"

const CRITICAL_LOAD = 220

export function Dashboard() {
  const [rooms, setRooms] = useState<Room[]>(initialRooms)
  // When true, alerts treat the office as "after hours" regardless of real clock.
  const [simulateAfterHours, setSimulateAfterHours] = useState(false)
  const [isRealAfterHours, setIsRealAfterHours] = useState(false)

  useEffect(() => {
    const check = () => {
      const hour = new Date().getHours()
      setIsRealAfterHours(hour >= 17 || hour < 6)
    }
    check()
    const id = setInterval(check, 30_000)
    return () => clearInterval(id)
  }, [])

  const afterHours = simulateAfterHours || isRealAfterHours

  const toggleDevice = (id: string) => {
    setRooms((prev) =>
      prev.map((room) => ({
        ...room,
        devices: room.devices.map((d) => (d.id === id ? { ...d, on: !d.on } : d)),
      })),
    )
  }

  const toggleRoom = (roomId: string, on: boolean) => {
    setRooms((prev) =>
      prev.map((room) =>
        room.id === roomId
          ? { ...room, devices: room.devices.map((d) => ({ ...d, on })) }
          : room,
      ),
    )
  }

  const total = totalPower(rooms)
  const active = activeCount(rooms)
  const totalDevices = rooms.reduce((n, r) => n + r.devices.length, 0)

  const alerts = useMemo<Alert[]>(() => {
    const list: Alert[] = []

    if (afterHours) {
      for (const room of rooms) {
        const onDevices = room.devices.filter((d) => d.on)
        if (onDevices.length > 0) {
          list.push({
            id: `after-hours-${room.id}`,
            level: "warning",
            title: `Device left ON after 5 PM`,
            detail: `${room.name}: ${onDevices.length} device${onDevices.length > 1 ? "s" : ""} still running outside office hours.`,
          })
        }
      }
    }

    if (total >= CRITICAL_LOAD) {
      list.push({
        id: "high-load",
        level: "critical",
        title: "High energy consumption",
        detail: `Total load is ${total} W, above the ${CRITICAL_LOAD} W safe threshold.`,
      })
    }

    for (const room of rooms) {
      if (room.devices.every((d) => d.on)) {
        list.push({
          id: `all-on-${room.id}`,
          level: "warning",
          title: "All devices running",
          detail: `${room.name} has every light and fan switched on.`,
        })
      }
    }

    return list
  }, [rooms, total, afterHours])

  return (
    <main className="cyber-grid min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <DashboardHeader
          totalWatts={total}
          activeDevices={active}
          totalDevices={totalDevices}
        />

        {/* Demo control for after-hours alerting */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card/60 px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock4 aria-hidden="true" className="size-4 text-primary" />
            <span>
              Office status:{" "}
              <span
                className={cn(
                  "font-medium",
                  afterHours ? "text-glow" : "text-chart-4",
                )}
              >
                {afterHours ? "After hours" : "Working hours"}
              </span>
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSimulateAfterHours((s) => !s)}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {simulateAfterHours ? (
              <>
                <Sun aria-hidden="true" className="size-3.5" />
                Simulate working hours
              </>
            ) : (
              <>
                <Moon aria-hidden="true" className="size-3.5" />
                Simulate after 5 PM
              </>
            )}
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Rooms */}
          <div className="lg:col-span-2">
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-2">
              {rooms.map((room) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  onToggleDevice={toggleDevice}
                  onToggleRoom={toggleRoom}
                />
              ))}
            </div>
          </div>

          {/* Sidebar: analytics + alerts */}
          <aside className="space-y-6">
            <AnalyticsPanel rooms={rooms} />
            <AlertsPanel alerts={alerts} />
          </aside>
        </div>
      </div>
    </main>
  )
}
