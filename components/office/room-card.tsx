"use client"

import { DoorOpen, Power } from "lucide-react"
import { cn } from "@/lib/utils"
import { type Room, roomPower } from "@/lib/office-data"
import { DeviceItem } from "./device-item"

interface RoomCardProps {
  room: Room
  onToggleDevice: (id: string) => void
  onToggleRoom: (roomId: string, on: boolean) => void
}

export function RoomCard({ room, onToggleDevice, onToggleRoom }: RoomCardProps) {
  const power = roomPower(room)
  const activeDevices = room.devices.filter((d) => d.on).length
  const anyOn = activeDevices > 0

  return (
    <section
      aria-label={room.name}
      className="flex flex-col rounded-xl border border-border bg-card p-5 shadow-lg shadow-black/20"
    >
      <header className="mb-4 flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary">
            <DoorOpen aria-hidden="true" className="size-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground text-balance">{room.name}</h3>
            <p className="text-xs text-muted-foreground">
              {activeDevices} of {room.devices.length} active
            </p>
          </div>
        </div>

        <div className="text-right">
          <p
            className={cn(
              "font-mono text-lg font-semibold tabular-nums",
              anyOn ? "text-primary" : "text-muted-foreground",
            )}
          >
            {power}
            <span className="ml-0.5 text-xs font-normal text-muted-foreground">W</span>
          </p>
        </div>
      </header>

      <div className="grid gap-2">
        {room.devices.map((device) => (
          <DeviceItem key={device.id} device={device} onToggle={onToggleDevice} />
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => onToggleRoom(room.id, true)}
          className="flex-1 rounded-md border border-primary/40 bg-primary/10 px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          All On
        </button>
        <button
          type="button"
          onClick={() => onToggleRoom(room.id, false)}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-border bg-secondary px-3 py-2 text-xs font-medium text-secondary-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Power aria-hidden="true" className="size-3.5" />
          All Off
        </button>
      </div>
    </section>
  )
}
