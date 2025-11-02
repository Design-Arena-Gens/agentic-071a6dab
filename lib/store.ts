"use client";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { PlanState, Room } from "@/lib/types";

function defaultRoom(): Room {
  return {
    id: crypto.randomUUID(),
    length: 5,
    width: 4,
    height: 2.7,
    wallThickness: 0.12,
    position: { x: 0, y: 0 },
    materials: {
      floorColor: "#eab308",
      wallColor: "#ffffff",
      wallColorSelected: "#60a5fa",
    },
    openings: [],
    furniture: [],
  };
}

export const usePlanStore = create<PlanState>()(
  devtools((set, get) => ({
    rooms: [],
    selectedId: null,
    settings: { showGrid: true },

    select: (id) => set({ selectedId: id }),
    addRoom: () => set((state) => ({ rooms: [...state.rooms, defaultRoom()] })),
    updateRoom: (id, partial) => set((state) => ({
      rooms: state.rooms.map((r) => (r.id === id ? { ...r, ...partial, materials: { ...r.materials, ...(partial as any).materials }, position: { ...r.position, ...(partial as any).position } } : r)),
    })),
    removeRoom: (id) => set((state) => ({ rooms: state.rooms.filter((r) => r.id !== id), selectedId: state.selectedId === id ? null : state.selectedId })),
    clearAll: () => set({ rooms: [], selectedId: null }),

    saveToLocalStorage: () => {
      const data = JSON.stringify({ rooms: get().rooms, settings: get().settings });
      localStorage.setItem("raumplaner.plan", data);
    },
    loadFromLocalStorage: () => {
      if (typeof window === "undefined") return;
      const raw = localStorage.getItem("raumplaner.plan");
      if (!raw) return;
      try {
        const parsed = JSON.parse(raw);
        set({ rooms: parsed.rooms ?? [], settings: parsed.settings ?? { showGrid: true } });
      } catch {}
    },
    exportJson: () => {
      return JSON.stringify({ rooms: get().rooms, settings: get().settings }, null, 2);
    },
    importJson: (json: string) => {
      try {
        const parsed = JSON.parse(json);
        set({ rooms: parsed.rooms ?? [], settings: parsed.settings ?? { showGrid: true } });
      } catch {}
    },
    setSettings: (partial) => set((state) => ({ settings: { ...state.settings, ...partial } })),
  }))
);
