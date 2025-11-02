"use client";
import { usePlanStore } from "@/lib/store";
import { Room } from "@/lib/types";
import { useState } from "react";

export function Sidebar() {
  const rooms = usePlanStore((s) => s.rooms);
  const selectedId = usePlanStore((s) => s.selectedId);
  const addRoom = usePlanStore((s) => s.addRoom);
  const updateRoom = usePlanStore((s) => s.updateRoom);
  const removeRoom = usePlanStore((s) => s.removeRoom);
  const select = usePlanStore((s) => s.select);
  const save = usePlanStore((s) => s.saveToLocalStorage);
  const load = usePlanStore((s) => s.loadFromLocalStorage);
  const clearAll = usePlanStore((s) => s.clearAll);
  const settings = usePlanStore((s) => s.settings);
  const setSettings = usePlanStore((s) => s.setSettings);
  const exportJson = usePlanStore((s) => s.exportJson);
  const importJson = usePlanStore((s) => s.importJson);

  const [importText, setImportText] = useState("");

  const selected = rooms.find((r) => r.id === selectedId);

  return (
    <div>
      <div className="header">
        <div className="h1">3D Raumplaner</div>
        <button className="btn ghost" onClick={() => setSettings({ showGrid: !settings.showGrid })}>{settings.showGrid ? "Raster aus" : "Raster an"}</button>
      </div>

      <div className="card">
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn" onClick={() => addRoom()}>Neuen Raum hinzuf?gen</button>
          <button className="btn secondary" onClick={save}>Speichern</button>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          <button className="btn ghost" onClick={load}>Laden</button>
          <button className="btn ghost" onClick={clearAll}>Alles l?schen</button>
        </div>
      </div>

      <div className="card">
        <div className="small" style={{ marginBottom: 8 }}>Export / Import</div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn" onClick={() => navigator.clipboard.writeText(exportJson())}>Export JSON kopieren</button>
        </div>
        <textarea className="input" style={{ marginTop: 8, height: 100 }} placeholder="JSON hier einf?gen" value={importText} onChange={(e) => setImportText(e.target.value)} />
        <button className="btn" onClick={() => importJson(importText)}>Importieren</button>
      </div>

      <div className="card">
        <div className="h1" style={{ fontSize: 16 }}>R?ume</div>
        {rooms.length === 0 && <div className="small">Noch keine R?ume. F?ge einen Raum hinzu.</div>}
        {rooms.map((r) => (
          <div key={r.id} className="card" style={{ background: selectedId === r.id ? "#eff6ff" : "white" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 600 }}>Raum {r.id.slice(0, 4)}</div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn ghost" onClick={() => select(r.id)}>Ausw?hlen</button>
                <button className="btn ghost" onClick={() => removeRoom(r.id)}>Entfernen</button>
              </div>
            </div>
            <div className="row" style={{ marginTop: 8 }}>
              <label>
                <div className="small">L?nge (m)</div>
                <input className="input" type="number" step="0.1" value={r.length} onChange={(e) => updateRoom(r.id, { length: parseFloat(e.target.value) })} />
              </label>
              <label>
                <div className="small">Breite (m)</div>
                <input className="input" type="number" step="0.1" value={r.width} onChange={(e) => updateRoom(r.id, { width: parseFloat(e.target.value) })} />
              </label>
            </div>
            <div className="row" style={{ marginTop: 8 }}>
              <label>
                <div className="small">H?he (m)</div>
                <input className="input" type="number" step="0.1" value={r.height} onChange={(e) => updateRoom(r.id, { height: parseFloat(e.target.value) })} />
              </label>
              <label>
                <div className="small">Wandst?rke (m)</div>
                <input className="input" type="number" step="0.01" value={r.wallThickness} onChange={(e) => updateRoom(r.id, { wallThickness: parseFloat(e.target.value) })} />
              </label>
            </div>
            <div className="row" style={{ marginTop: 8 }}>
              <label>
                <div className="small">X-Position</div>
                <input className="input" type="number" step="0.1" value={r.position.x} onChange={(e) => updateRoom(r.id, { position: { ...r.position, x: parseFloat(e.target.value) } })} />
              </label>
              <label>
                <div className="small">Y-Position</div>
                <input className="input" type="number" step="0.1" value={r.position.y} onChange={(e) => updateRoom(r.id, { position: { ...r.position, y: parseFloat(e.target.value) } })} />
              </label>
            </div>
            <div className="row" style={{ marginTop: 8 }}>
              <label>
                <div className="small">Bodenfarbe</div>
                <input className="input" type="color" value={r.materials.floorColor} onChange={(e) => updateRoom(r.id, { materials: { ...r.materials, floorColor: e.target.value } })} />
              </label>
              <label>
                <div className="small">Wandfarbe</div>
                <input className="input" type="color" value={r.materials.wallColor} onChange={(e) => updateRoom(r.id, { materials: { ...r.materials, wallColor: e.target.value } })} />
              </label>
            </div>

            <hr />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 600 }}>?ffnungen</div>
              <button className="btn ghost" onClick={() => updateRoom(r.id, { openings: [...r.openings, { id: crypto.randomUUID(), type: "window", wall: "N", position: { x: 0, y: 1.2 }, size: { width: 1.2, height: 1 } }] })}>Fenster</button>
              <button className="btn ghost" onClick={() => updateRoom(r.id, { openings: [...r.openings, { id: crypto.randomUUID(), type: "door", wall: "S", position: { x: 0, y: 1 }, size: { width: 0.9, height: 2 } }] })}>T?r</button>
            </div>
            {r.openings.map((o) => (
              <div key={o.id} className="row" style={{ marginTop: 8 }}>
                <select className="select" value={o.wall} onChange={(e) => updateRoom(r.id, { openings: r.openings.map((x) => x.id === o.id ? { ...x, wall: e.target.value as any } : x) })}>
                  <option value="N">Nord</option>
                  <option value="S">S?d</option>
                  <option value="E">Ost</option>
                  <option value="W">West</option>
                </select>
                <select className="select" value={o.type} onChange={(e) => updateRoom(r.id, { openings: r.openings.map((x) => x.id === o.id ? { ...x, type: e.target.value as any } : x) })}>
                  <option value="window">Fenster</option>
                  <option value="door">T?r</option>
                </select>
                <input className="input" type="number" step="0.1" value={o.position.x} onChange={(e) => updateRoom(r.id, { openings: r.openings.map((x) => x.id === o.id ? { ...x, position: { ...x.position, x: parseFloat(e.target.value) } } : x) })} />
                <input className="input" type="number" step="0.1" value={o.position.y} onChange={(e) => updateRoom(r.id, { openings: r.openings.map((x) => x.id === o.id ? { ...x, position: { ...x.position, y: parseFloat(e.target.value) } } : x) })} />
                <input className="input" type="number" step="0.1" value={o.size.width} onChange={(e) => updateRoom(r.id, { openings: r.openings.map((x) => x.id === o.id ? { ...x, size: { ...x.size, width: parseFloat(e.target.value) } } : x) })} />
                <input className="input" type="number" step="0.1" value={o.size.height} onChange={(e) => updateRoom(r.id, { openings: r.openings.map((x) => x.id === o.id ? { ...x, size: { ...x.size, height: parseFloat(e.target.value) } } : x) })} />
                <button className="btn ghost" onClick={() => updateRoom(r.id, { openings: r.openings.filter((x) => x.id !== o.id) })}>L?schen</button>
              </div>
            ))}

            <hr />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 600 }}>M?bel</div>
              <button className="btn ghost" onClick={() => addFurniture(r, "sofa")}>Sofa</button>
              <button className="btn ghost" onClick={() => addFurniture(r, "table")}>Tisch</button>
              <button className="btn ghost" onClick={() => addFurniture(r, "bed")}>Bett</button>
            </div>
            {r.furniture.map((f) => (
              <div key={f.id} className="row" style={{ marginTop: 8 }}>
                <select className="select" value={f.kind} onChange={(e) => updateRoom(r.id, { furniture: r.furniture.map((x) => x.id === f.id ? { ...x, kind: e.target.value as any } : x) })}>
                  <option value="sofa">Sofa</option>
                  <option value="table">Tisch</option>
                  <option value="bed">Bett</option>
                </select>
                <input className="input" type="color" value={f.color} onChange={(e) => updateRoom(r.id, { furniture: r.furniture.map((x) => x.id === f.id ? { ...x, color: e.target.value } : x) })} />
                <input className="input" type="number" step="0.1" value={f.position.x} onChange={(e) => updateRoom(r.id, { furniture: r.furniture.map((x) => x.id === f.id ? { ...x, position: { ...x.position, x: parseFloat(e.target.value) } } : x) })} />
                <input className="input" type="number" step="0.1" value={f.position.z} onChange={(e) => updateRoom(r.id, { furniture: r.furniture.map((x) => x.id === f.id ? { ...x, position: { ...x.position, z: parseFloat(e.target.value) } } : x) })} />
                <input className="input" type="number" step="0.1" value={f.size.x} onChange={(e) => updateRoom(r.id, { furniture: r.furniture.map((x) => x.id === f.id ? { ...x, size: { ...x.size, x: parseFloat(e.target.value) } } : x) })} />
                <input className="input" type="number" step="0.1" value={f.size.z} onChange={(e) => updateRoom(r.id, { furniture: r.furniture.map((x) => x.id === f.id ? { ...x, size: { ...x.size, z: parseFloat(e.target.value) } } : x) })} />
                <button className="btn ghost" onClick={() => updateRoom(r.id, { furniture: r.furniture.filter((x) => x.id !== f.id) })}>L?schen</button>
              </div>
            ))}
          </div>
        ))}
      </div>

      {selected && (
        <div className="card">
          <div className="h1" style={{ fontSize: 16 }}>Ausgew?hlter Raum</div>
          <div className="small">ID: {selected.id}</div>
        </div>
      )}
    </div>
  );
}

function addFurniture(r: Room, kind: "sofa" | "table" | "bed") {
  const updateRoom = usePlanStore.getState().updateRoom;
  const id = crypto.randomUUID();
  const color = kind === "table" ? "#b45309" : kind === "bed" ? "#64748b" : "#111827";
  const size = kind === "table" ? { x: 1.4, y: 0.08, z: 0.8 } : kind === "bed" ? { x: 2, y: 0.4, z: 1.6 } : { x: 2, y: 0.8, z: 0.8 };
  const newItem = { id, kind, color, position: { x: 0, y: size.y / 2, z: 0 }, size } as any;
  updateRoom(r.id, { furniture: [...r.furniture, newItem] } as any);
}
