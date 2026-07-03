export type DeviceType = "light" | "fan"

export interface Device {
  id: string
  name: string
  type: DeviceType
  on: boolean
  /** Power draw in watts when the device is ON */
  watts: number
}

export interface Room {
  id: string
  name: string
  devices: Device[]
}

/** Power ratings per device type (watts) */
export const POWER = {
  light: 12,
  fan: 55,
} as const

function makeDevices(roomId: string): Device[] {
  const lights: Device[] = Array.from({ length: 3 }, (_, i) => ({
    id: `${roomId}-light-${i + 1}`,
    name: `Light ${i + 1}`,
    type: "light" as const,
    on: false,
    watts: POWER.light,
  }))
  const fans: Device[] = Array.from({ length: 2 }, (_, i) => ({
    id: `${roomId}-fan-${i + 1}`,
    name: `Fan ${i + 1}`,
    type: "fan" as const,
    on: false,
    watts: POWER.fan,
  }))
  return [...lights, ...fans]
}

export const initialRooms: Room[] = [
  { id: "drawing-room", name: "Drawing Room", devices: makeDevices("drawing-room") },
  { id: "work-room-1", name: "Work Room 1", devices: makeDevices("work-room-1") },
  { id: "work-room-2", name: "Work Room 2", devices: makeDevices("work-room-2") },
].map((room) => {
  // Seed a few devices ON for an interesting initial state
  const seeded = new Set([
    "drawing-room-light-1",
    "drawing-room-fan-1",
    "work-room-1-light-2",
    "work-room-1-light-3",
    "work-room-2-fan-2",
  ])
  return {
    ...room,
    devices: room.devices.map((d) => (seeded.has(d.id) ? { ...d, on: true } : d)),
  }
})

export function roomPower(room: Room): number {
  return room.devices.reduce((sum, d) => sum + (d.on ? d.watts : 0), 0)
}

export function totalPower(rooms: Room[]): number {
  return rooms.reduce((sum, r) => sum + roomPower(r), 0)
}

export function activeCount(rooms: Room[]): number {
  return rooms.reduce((sum, r) => sum + r.devices.filter((d) => d.on).length, 0)
}
