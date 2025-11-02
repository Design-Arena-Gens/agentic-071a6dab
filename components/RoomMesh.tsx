"use client";
import { useMemo } from "react";
import * as THREE from "three";
import { Room } from "@/lib/types";
import { usePlanStore } from "@/lib/store";

export function RoomMesh({ room }: { room: Room }) {
  const { length, width, height, wallThickness, position } = room;
  const { selectedId, select } = usePlanStore();

  // Precompute floor geometry
  const floorGeom = useMemo(() => {
    const g = new THREE.PlaneGeometry(length, width);
    g.rotateX(-Math.PI / 2);
    return g;
  }, [length, width]);

  const isSelected = selectedId === room.id;

  const wallColor = isSelected ? room.materials.wallColorSelected : room.materials.wallColor;

  const halfL = length / 2;
  const halfW = width / 2;

  return (
    <group position={[position.x, 0, position.y]}>
      {/* Floor */}
      <mesh geometry={floorGeom} receiveShadow castShadow onClick={(e) => { e.stopPropagation(); select(room.id); }}>
        <meshStandardMaterial color={room.materials.floorColor} metalness={0.05} roughness={0.95} />
      </mesh>

      {/* Walls as 4 thin boxes */}
      {/* North */}
      <mesh position={[0, height / 2, -halfW + wallThickness / 2]} castShadow receiveShadow onClick={(e) => { e.stopPropagation(); select(room.id); }}>
        <boxGeometry args={[length, height, wallThickness]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>
      {/* South */}
      <mesh position={[0, height / 2, halfW - wallThickness / 2]} castShadow receiveShadow onClick={(e) => { e.stopPropagation(); select(room.id); }}>
        <boxGeometry args={[length, height, wallThickness]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>
      {/* West */}
      <mesh position={[-halfL + wallThickness / 2, height / 2, 0]} castShadow receiveShadow onClick={(e) => { e.stopPropagation(); select(room.id); }}>
        <boxGeometry args={[wallThickness, height, width]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>
      {/* East */}
      <mesh position={[halfL - wallThickness / 2, height / 2, 0]} castShadow receiveShadow onClick={(e) => { e.stopPropagation(); select(room.id); }}>
        <boxGeometry args={[wallThickness, height, width]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>

      {/* Simple window/door placeholders (visual only) */}
      {room.openings.map((o) => {
        const isEW = o.wall === "E" || o.wall === "W";
        const rotationY = isEW ? Math.PI / 2 : 0;
        const z = o.wall === "N" ? -halfW + 0.06 : o.wall === "S" ? halfW - 0.06 : 0;
        const x = isEW ? (o.wall === "E" ? halfL - 0.06 : -halfL + 0.06) : o.position.x;
        return (
          <mesh key={o.id} position={[x, o.position.y, z]} rotation={[0, rotationY, 0]}>
            <boxGeometry args={[o.size.width, o.size.height, 0.08]} />
            <meshStandardMaterial color={o.type === "window" ? "#60a5fa" : "#0f172a"} opacity={o.type === "window" ? 0.6 : 1} transparent={o.type === "window"} />
          </mesh>
        );
      })}

      {/* Furniture */}
      {room.furniture.map((f) => (
        <group key={f.id} position={[f.position.x, f.position.y, f.position.z]}>
          {f.kind === "table" ? (
            <mesh castShadow receiveShadow>
              <boxGeometry args={[f.size.x, f.size.y, f.size.z]} />
              <meshStandardMaterial color={f.color} roughness={0.8} />
            </mesh>
          ) : f.kind === "bed" ? (
            <mesh castShadow receiveShadow>
              <boxGeometry args={[f.size.x, f.size.y, f.size.z]} />
              <meshStandardMaterial color={f.color} roughness={0.9} />
            </mesh>
          ) : (
            <mesh castShadow receiveShadow>
              <boxGeometry args={[f.size.x, f.size.y, f.size.z]} />
              <meshStandardMaterial color={f.color} roughness={0.7} />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}
