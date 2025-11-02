export type Opening = {
  id: string;
  type: "window" | "door";
  wall: "N" | "S" | "E" | "W";
  position: { x: number; y: number }; // x along wall, y from floor
  size: { width: number; height: number };
};

export type FurnitureItem = {
  id: string;
  kind: "sofa" | "table" | "bed";
  position: { x: number; y: number; z: number };
  size: { x: number; y: number; z: number };
  color: string;
};

export type Room = {
  id: string;
  length: number; // X dimension
  width: number; // Z dimension
  height: number;
  wallThickness: number;
  position: { x: number; y: number }; // on ground plane
  materials: {
    floorColor: string;
    wallColor: string;
    wallColorSelected: string;
  };
  openings: Opening[];
  furniture: FurnitureItem[];
};

export type PlanSettings = {
  showGrid: boolean;
};

export type PlanState = {
  rooms: Room[];
  selectedId: string | null;
  settings: PlanSettings;

  select: (id: string | null) => void;
  addRoom: () => void;
  updateRoom: (id: string, partial: Partial<Room>) => void;
  removeRoom: (id: string) => void;
  clearAll: () => void;

  saveToLocalStorage: () => void;
  loadFromLocalStorage: () => void;
  exportJson: () => string;
  importJson: (json: string) => void;
  setSettings: (partial: Partial<PlanSettings>) => void;
};
